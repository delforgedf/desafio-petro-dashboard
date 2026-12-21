import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { CsvParseResult, VendaAgrupada } from '../../core/models/venda.model';
import { CsvExportService } from '../../core/services/csv-export.service';
import { LocalStorageService } from '../../core/services/local-storage.service';
import { VendasService } from '../../core/services/vendas.service';
import { DetalheComponent } from './detalhe/detalhe.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent implements OnInit {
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
    private readonly modalService: BsModalService,
    private readonly localStorageService: LocalStorageService,
    private readonly csvExportService: CsvExportService
  ) {}

  ngOnInit(): void {
    const vendasPersistidas = this.localStorageService.recuperarVendas();

    if (vendasPersistidas) {
      this.aplicarVendas(vendasPersistidas);
    }
  }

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

    this.aplicarVendas(resultado.vendas);
    if (resultado.vendas.length) {
      this.localStorageService.salvarVendas(resultado.vendas);
    } else {
      this.localStorageService.limparVendas();
    }

    if (resultado.vendas.length) {
      this.mensagemTitulo = '';
      this.mensagem = `${resultado.vendas.length} registro(s) importado(s) com sucesso.`;
    } else {
      this.mensagemTitulo = '';
      this.mensagem = 'Arquivo válido, mas não contém registros de venda.';
    }
    this.tipoMensagem = 'aviso';
  }

  exportarAgregados(): void {
    this.csvExportService.exportarAgregados(this.produtosFiltrados);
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

  private aplicarVendas(vendas: CsvParseResult['vendas']): void {
    this.produtos = this.vendasService.agruparPorProduto(vendas);
    this.dadosCarregados = vendas.length > 0;
    this.totalGeral = this.vendasService.calcularTotalGeral(this.produtos);
    this.maisVendido = this.vendasService.obterMaisVendido(this.produtos);
    this.atualizarProdutosFiltrados();
  }

  private registrarFalha(detalhe: string): void {
    const estado = this.dadosCarregados
      ? 'Os dados anteriores foram mantidos.'
      : 'Nenhum dado foi carregado.';

    this.mensagemTitulo = `Não foi possível importar o arquivo. ${estado}`;
    this.mensagem = detalhe;
  }

}

