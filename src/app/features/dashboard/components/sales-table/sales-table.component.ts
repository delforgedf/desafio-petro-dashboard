import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { VendaAgrupada } from '../../../../core/models/venda.model';

@Component({
  selector: 'app-sales-table',
  templateUrl: './sales-table.component.html',
  styleUrls: ['./sales-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SalesTableComponent implements OnChanges {
  @Input() produtosFiltrados: VendaAgrupada[] = [];
  @Input() filtro = '';
  @Output() readonly filtroChange = new EventEmitter<string>();
  @Output() readonly detalheSelecionado = new EventEmitter<VendaAgrupada>();
  @Output() readonly exportar = new EventEmitter<void>();
  readonly rowsPerPageOptions = [10, 25, 50, 100];
  first = 0;
  rows = 10;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['produtosFiltrados']) {
      this.first = 0;
    }
  }

  atualizarFiltro(filtro: string): void {
    this.first = 0;
    this.filtroChange.emit(filtro);
  }

  alterarPagina(evento: { first?: number; rows?: number }): void {
    this.first = evento.first ?? 0;
    this.rows = evento.rows ?? this.rows;
  }

  abrirDetalhe(produto: VendaAgrupada): void {
    this.detalheSelecionado.emit(produto);
  }

  solicitarExportacao(): void {
    this.exportar.emit();
  }

  trackByProduto(_index: number, produto: VendaAgrupada): string {
    return produto.produto;
  }
}
