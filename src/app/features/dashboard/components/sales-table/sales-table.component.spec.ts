import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SalesTableComponent } from './sales-table.component';

describe('SalesTableComponent', () => {
  let component: SalesTableComponent;
  let fixture: ComponentFixture<SalesTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [SalesTableComponent] });
    TestBed.overrideComponent(SalesTableComponent, { set: { template: '' } });
    await TestBed.compileComponents();
    fixture = TestBed.createComponent(SalesTableComponent);
    component = fixture.componentInstance;
  });

  it('emite alterações do filtro', () => {
    const filtro = jasmine.createSpy('filtro');
    component.filtroChange.subscribe(filtro);

    component.atualizarFiltro('cam');

    expect(filtro).toHaveBeenCalledWith('cam');
  });

  it('solicita a exportação dos agregados', () => {
    const exportar = jasmine.createSpy('exportar');
    component.exportar.subscribe(exportar);

    component.solicitarExportacao();

    expect(exportar).toHaveBeenCalled();
  });

  it('identifica a linha pelo produto', () => {
    expect(component.trackByProduto(0, { produto: 'Camiseta' } as any)).toBe('Camiseta');
  });

  it('reseta a página ao alterar o filtro', () => {
    component.first = 50;

    component.atualizarFiltro('cam');

    expect(component.first).toBe(0);
  });

  it('atualiza a página e a quantidade de linhas', () => {
    component.alterarPagina({ first: 25, rows: 50 });

    expect(component.first).toBe(25);
    expect(component.rows).toBe(50);
  });
});
