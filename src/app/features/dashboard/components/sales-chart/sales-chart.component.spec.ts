import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SalesChartComponent } from './sales-chart.component';

describe('SalesChartComponent', () => {
  let component: SalesChartComponent;
  let fixture: ComponentFixture<SalesChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [SalesChartComponent] });
    TestBed.overrideComponent(SalesChartComponent, { set: { template: '' } });
    await TestBed.compileComponents();
    fixture = TestBed.createComponent(SalesChartComponent);
    component = fixture.componentInstance;
  });

  it('monta labels e quantidades a partir dos produtos', () => {
    component.produtos = [
      { produto: 'Camiseta', quantidade: 3, valorTotal: 30, vendas: [] }
    ];
    component.ngOnChanges({} as any);

    expect(component.chartData.labels).toEqual(['Camiseta']);
    expect(component.chartData.datasets[0].data).toEqual([3]);
  });

  it('limita o gráfico aos 20 produtos com maior quantidade', () => {
    component.produtos = Array.from({ length: 25 }, (_item, indice) => ({
      produto: `Produto ${indice}`,
      quantidade: indice + 1,
      valorTotal: indice + 1,
      vendas: []
    }));

    component.ngOnChanges({} as any);

    expect(component.chartData.labels?.length).toBe(20);
    expect(component.chartData.labels?.[0]).toBe('Produto 24');
    expect(component.chartOptions.indexAxis).toBe('y');
  });
});
