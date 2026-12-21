import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CsvParseResult, VendaAgrupada } from '../../core/models/venda.model';
import { VendasService } from '../../core/services/vendas.service';
import { DetalheComponent } from './detalhe/detalhe.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
  produtos: VendaAgrupada[] = [];
  dadosCarregados = false;
  private filtroValor = '';
  produtosFiltrados: VendaAgrupada[] = [];
  totalGeral = 0;
  maisVendido: VendaAgrupada | null = null;
  mensagemTitulo = '';
  mensagem = '';
  tipoMensagem: 'erro' | 'aviso' = 'aviso';

  constructor(
    private readonly vendasService: VendasService,
    private readonly modalService: BsModalService
  ) {}

  get filtro(): string {
    return this.filtroValor;
  }

  set filtro(filtro: string) {
    this.filtroValor = filtro;
    this.atualizarProdutosFiltrados();
  }

  atualizarFiltro(filtro: string): void {
    this.filtro = filtro;
  }

  atualizarDados(resultado: CsvParseResult): void {
    if (resultado.erros.length) {
      this.registrarFalha(`Formato de arquivo inválido: ${resultado.erros.length} linha(s) com problema.`);
      this.tipoMensagem = 'erro';
      return;
    }

    this.produtos = this.vendasService.agruparPorProduto(resultado.vendas);
    this.dadosCarregados = resultado.vendas.length > 0;
    this.totalGeral = this.vendasService.calcularTotalGeral(this.produtos);
    this.maisVendido = this.vendasService.obterMaisVendido(this.produtos);
    this.atualizarProdutosFiltrados();
    if (resultado.vendas.length) {
      this.mensagemTitulo = '';
      this.mensagem = `${resultado.vendas.length} registro(s) importado(s) com sucesso.`;
    } else {
      this.mensagemTitulo = '';
      this.mensagem = 'Arquivo válido, mas não contém registros de venda.';
    }
    this.tipoMensagem = 'aviso';
  }

  exibirErro(mensagem: string): void {
    this.registrarFalha(mensagem);
    this.tipoMensagem = 'erro';
  }

  abrirDetalhe(resumo: VendaAgrupada): void {
    this.modalService.show(DetalheComponent, {
      class: 'modal-dialog-centered',
      initialState: { resumo }
    });
  }

  private atualizarProdutosFiltrados(): void {
    const termo = this.filtroValor.trim().toLocaleLowerCase();
    this.produtosFiltrados = termo
      ? this.produtos.filter(({ produto }) => produto.toLocaleLowerCase().includes(termo))
      : this.produtos;
  }

  private registrarFalha(detalhe: string): void {
    const estado = this.dadosCarregados
      ? 'Os dados anteriores foram mantidos.'
      : 'Nenhum dado foi carregado.';

    this.mensagemTitulo = `Não foi possível importar o arquivo. ${estado}`;
    this.mensagem = detalhe;
  }

}

