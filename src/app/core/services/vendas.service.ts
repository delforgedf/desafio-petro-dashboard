import { Injectable } from '@angular/core';
import { CsvParseResult, Venda, VendaAgrupada } from '../models/venda.model';

interface CsvLinha {
  colunas: string[];
  numero: number;
}

@Injectable({ providedIn: 'root' })
export class VendasService {
  private readonly cabecalhoEsperado = ['produto', 'quantidade', 'preco_unitario'];
  private readonly limiteRegistros = 10000;
  private readonly limiteQuantidade = 1000000;
  private readonly limitePrecoUnitario = 1000000000;

  parseCsv(conteudo: string): CsvParseResult {
    const linhas = this.lerLinhasCsv(conteudo.replace(/^\uFEFF/, ''));

    if (!linhas.length || linhas[0].colunas.join(',').toLowerCase() !== this.cabecalhoEsperado.join(',')) {
      throw new Error('Formato de arquivo inválido. Use a planilha de modelo para o upload.');
    }

    if (linhas.length - 1 > this.limiteRegistros) {
      throw new Error('Formato de arquivo inválido. O CSV deve ter no máximo 10000 registros.');
    }

    const vendas: Venda[] = [];
    const erros: string[] = [];

    linhas.slice(1).forEach(({ colunas, numero }) => {
      if (colunas.length === 1 && !colunas[0].trim()) {
        return;
      }

      const produto = this.normalizarNomeProduto(colunas[0] ?? '');
      const quantidadeTexto = (colunas[1] ?? '').trim();
      const precoTexto = (colunas[2] ?? '').trim();
      const quantidade = Number(quantidadeTexto);
      const precoUnitario = Number(precoTexto);
      const problemas: string[] = [];

      if (colunas.length !== 3) {
        problemas.push('deve possuir exatamente 3 colunas');
      }

      if (!produto) {
        problemas.push('o produto é obrigatório');
      }

      if (
        !quantidadeTexto ||
        !Number.isSafeInteger(quantidade) ||
        quantidade <= 0 ||
        quantidade > this.limiteQuantidade
      ) {
        problemas.push('a quantidade deve ser um número inteiro entre 1 e 1000000');
      }

      if (
        !precoTexto ||
        !Number.isFinite(precoUnitario) ||
        precoUnitario < 0 ||
        precoUnitario > this.limitePrecoUnitario
      ) {
        problemas.push('o preço unitário deve estar entre 0 e 1000000000');
      }

      if (
        Number.isSafeInteger(quantidade) &&
        Number.isFinite(precoUnitario) &&
        quantidade * precoUnitario > Number.MAX_SAFE_INTEGER
      ) {
        problemas.push('o valor da linha excede o limite numérico seguro');
      }

      if (problemas.length) {
        erros.push(`Linha ${numero} inválida: ${problemas.join('; ')}.`);
        return;
      }

      vendas.push({ produto, quantidade, precoUnitario });
    });

    return { vendas, erros };
  }

  agruparPorProduto(vendas: Venda[]): VendaAgrupada[] {
    const agrupadas = new Map<string, VendaAgrupada>();

    vendas.forEach((venda) => {
      const chaveProduto = this.normalizarChaveProduto(venda.produto);
      const existente = agrupadas.get(chaveProduto);
      const valor = venda.quantidade * venda.precoUnitario;

      if (existente) {
        existente.quantidade += venda.quantidade;
        existente.valorTotal += valor;
        existente.vendas.push(venda);
        return;
      }

      agrupadas.set(chaveProduto, {
        produto: venda.produto,
        quantidade: venda.quantidade,
        valorTotal: valor,
        vendas: [venda]
      });
    });

    return Array.from(agrupadas.values());
  }

  calcularTotalGeral(vendas: VendaAgrupada[]): number {
    return vendas.reduce((total, venda) => total + venda.valorTotal, 0);
  }

  obterMaisVendido(vendas: VendaAgrupada[]): VendaAgrupada | null {
    return vendas.reduce<VendaAgrupada | null>(
      (maisVendido, venda) =>
        !maisVendido || venda.quantidade > maisVendido.quantidade ? venda : maisVendido,
      null
    );
  }

  private lerLinhasCsv(conteudo: string): CsvLinha[] {
    const linhas: CsvLinha[] = [];
    let colunas: string[] = [];
    let campo = '';
    let dentroDeAspas = false;
    let aspasFechadas = false;
    let linhaAtual = 1;
    let inicioDaLinha = 1;

    const finalizarLinha = (): void => {
      colunas.push(campo);
      if (colunas.some((coluna) => coluna.trim())) {
        linhas.push({ colunas, numero: inicioDaLinha });
      }
      colunas = [];
      campo = '';
      aspasFechadas = false;
      inicioDaLinha = linhaAtual + 1;
    };

    for (let indice = 0; indice < conteudo.length; indice += 1) {
      const caractere = conteudo[indice];
      const proximo = conteudo[indice + 1];

      if (dentroDeAspas) {
        if (caractere === '"' && proximo === '"') {
          campo += '"';
          indice += 1;
        } else if (caractere === '"') {
          dentroDeAspas = false;
          aspasFechadas = true;
        } else {
          campo += caractere;
          if (caractere === '\n') {
            linhaAtual += 1;
          }
        }
        continue;
      }

      if (aspasFechadas) {
        if (caractere === ',') {
          colunas.push(campo);
          campo = '';
          aspasFechadas = false;
          continue;
        }

        if (caractere === '\r' || caractere === '\n') {
          if (caractere === '\r' && proximo === '\n') {
            indice += 1;
          }
          finalizarLinha();
          linhaAtual += 1;
          continue;
        }

        if (caractere.trim()) {
          throw new Error('Formato de arquivo inválido. Use a planilha de modelo para o upload.');
        }

        continue;
      }

      if (caractere === '"' && !campo.trim()) {
        campo = '';
        dentroDeAspas = true;
        continue;
      }

      if (caractere === ',') {
        colunas.push(campo);
        campo = '';
        continue;
      }

      if (caractere === '\r' || caractere === '\n') {
        if (caractere === '\r' && proximo === '\n') {
          indice += 1;
        }
        finalizarLinha();
        linhaAtual += 1;
        continue;
      }

      campo += caractere;
    }

    if (dentroDeAspas) {
      throw new Error('Formato de arquivo inválido. Use a planilha de modelo para o upload.');
    }

    if (campo || colunas.length) {
      finalizarLinha();
    }

    return linhas;
  }

  private normalizarNomeProduto(produto: string): string {
    return produto.trim().replace(/\s+/g, ' ');
  }

  private normalizarChaveProduto(produto: string): string {
    return this.normalizarNomeProduto(produto).toLocaleLowerCase('pt-BR');
  }
}

