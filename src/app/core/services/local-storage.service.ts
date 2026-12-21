import { Injectable } from '@angular/core';
import { Venda } from '../models/venda.model';

interface PersistedSales {
  version: 1;
  savedAt: string;
  vendas: Venda[];
}

@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  private static readonly CHAVE_VENDAS = 'petro-dashboard:last-sales:v1';
  private readonly limiteQuantidade = 1000000;
  private readonly limitePrecoUnitario = 1000000000;

  salvarVendas(vendas: Venda[]): void {
    if (!vendas.every((venda) => this.vendaValida(venda))) {
      return;
    }

    const payload: PersistedSales = {
      version: 1,
      savedAt: new Date().toISOString(),
      vendas
    };

    try {
      localStorage.setItem(LocalStorageService.CHAVE_VENDAS, JSON.stringify(payload));
    } catch {
      // O dashboard continua funcionando mesmo sem espaço ou acesso ao storage.
    }
  }

  recuperarVendas(): Venda[] | null {
    try {
      const conteudo = localStorage.getItem(LocalStorageService.CHAVE_VENDAS);

      if (!conteudo) {
        return null;
      }

      const payload: unknown = JSON.parse(conteudo);

      if (!this.payloadValido(payload)) {
        this.limparVendas();
        return null;
      }

      return payload.vendas;
    } catch {
      this.limparVendas();
      return null;
    }
  }

  limparVendas(): void {
    try {
      localStorage.removeItem(LocalStorageService.CHAVE_VENDAS);
    } catch {
      // O estado em memória continua sendo a fonte de dados da sessão atual.
    }
  }

  private payloadValido(payload: unknown): payload is PersistedSales {
    if (!payload || typeof payload !== 'object') {
      return false;
    }

    const dados = payload as Partial<PersistedSales>;

    return (
      dados.version === 1 &&
      typeof dados.savedAt === 'string' &&
      !Number.isNaN(Date.parse(dados.savedAt)) &&
      Array.isArray(dados.vendas) &&
      dados.vendas.length <= 10000 &&
      dados.vendas.every((venda) => this.vendaValida(venda))
    );
  }

  private vendaValida(venda: unknown): venda is Venda {
    if (!venda || typeof venda !== 'object') {
      return false;
    }

    const registro = venda as Partial<Venda>;

    return (
      typeof registro.produto === 'string' &&
      registro.produto.trim().length > 0 &&
      typeof registro.quantidade === 'number' &&
      Number.isSafeInteger(registro.quantidade) &&
      registro.quantidade > 0 &&
      registro.quantidade <= this.limiteQuantidade &&
      typeof registro.precoUnitario === 'number' &&
      Number.isFinite(registro.precoUnitario) &&
      registro.precoUnitario >= 0 &&
      registro.precoUnitario <= this.limitePrecoUnitario &&
      registro.quantidade * registro.precoUnitario <= Number.MAX_SAFE_INTEGER
    );
  }
}

