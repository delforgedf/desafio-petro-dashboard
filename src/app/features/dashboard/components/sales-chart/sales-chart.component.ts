import { ChangeDetectionStrategy, Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { VendaAgrupada } from '../../../../core/models/venda.model';

@Component({
  selector: 'app-sales-chart',
  templateUrl: './sales-chart.component.html',
  styleUrls: ['./sales-chart.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SalesChartComponent implements OnChanges {
  @Input() produtos: VendaAgrupada[] = [];

  readonly limiteGrafico = 20;
  chartData: ChartData<'bar'> = { labels: [], datasets: [] };
  alturaGrafico = 320;
  readonly chartOptions: ChartOptions<'bar'> = {
    indexAxis: 'y',
    maintainAspectRatio: false,
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { x: { beginAtZero: true }, y: { ticks: { autoSkip: false } } }
  };

  ngOnChanges(_changes: SimpleChanges): void {
    const produtosDoGrafico = [...this.produtos]
      .sort((primeiro, segundo) => segundo.quantidade - primeiro.quantidade)
      .slice(0, this.limiteGrafico);

    this.alturaGrafico = Math.min(560, Math.max(320, produtosDoGrafico.length * 28 + 80));
    this.chartData = {
      labels: produtosDoGrafico.map(({ produto }) => this.obterRotuloGrafico(produto)),
      datasets: [{ data: produtosDoGrafico.map(({ quantidade }) => quantidade), backgroundColor: '#1f6f8b' }]
    };
  }

  private obterRotuloGrafico(produto: string): string {
    return produto.length > 24 ? `${produto.slice(0, 22)}…` : produto;
  }
}
