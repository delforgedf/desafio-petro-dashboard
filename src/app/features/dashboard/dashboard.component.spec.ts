import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BsModalService } from 'ngx-bootstrap/modal';
import { DashboardComponent } from './dashboard.component';
import { CsvExportService } from '../../core/services/csv-export.service';
import { LocalStorageService } from '../../core/services/local-storage.service';
import { VendasService } from '../../core/services/vendas.service';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashboardComponent],
      providers: [
        VendasService,
        { provide: LocalStorageService, useValue: {
          salvarVendas: jasmine.createSpy('salvarVendas'),
          recuperarVendas: jasmine.createSpy('recuperarVendas').and.returnValue(null),
          limparVendas: jasmine.createSpy('limparVendas')
        } },
        { provide: CsvExportService, useValue: { exportarAgregados: jasmine.createSpy('exportarAgregados') } },
        { provide: BsModalService, useValue: { show: jasmine.createSpy('show') } }
      ]
    });
    TestBed.overrideComponent(DashboardComponent, { set: { template: '' } });
    await TestBed.compileComponents();
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
  });

  it('filtra produtos pelo nome', () => {
    component.atualizarDados({
      vendas: [{ produto: 'Camiseta', quantidade: 1, precoUnitario: 10 }, { produto: 'Calça', quantidade: 2, precoUnitario: 20 }],
      erros: []
    });
    component.filtro = 'cam';
    expect(component.produtosFiltrados.map(({ produto }) => produto)).toEqual(['Camiseta']);
  });

  it('abre o modal com o resumo selecionado', () => {
    const resumo = { produto: 'Camiseta', quantidade: 1, valorTotal: 10, vendas: [] } as any;
    const modalService = TestBed.inject(BsModalService) as jasmine.SpyObj<BsModalService>;

    component.abrirDetalhe(resumo);

    expect(modalService.show).toHaveBeenCalledWith(jasmine.anything(), {
      class: 'modal-dialog-centered',
      initialState: { resumo }
    });
  });

  it('não considera um CSV sem registros como dados carregados', () => {
    component.atualizarDados({ vendas: [], erros: [] });

    expect(component.dadosCarregados).toBeFalse();
    expect(component.mensagem).toBe('Arquivo válido, mas não contém registros de venda.');
  });

  it('libera os indicadores quando o CSV possui registros', () => {
    component.atualizarDados({
      vendas: [{ produto: 'Camiseta', quantidade: 1, precoUnitario: 10 }],
      erros: []
    });

    expect(component.dadosCarregados).toBeTrue();
  });

  it('persiste registros válidos e limpa a persistência para CSV vazio', () => {
    const storage = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;

    component.atualizarDados({
      vendas: [{ produto: 'Camiseta', quantidade: 1, precoUnitario: 10 }],
      erros: []
    });
    component.atualizarDados({ vendas: [], erros: [] });

    expect(storage.salvarVendas).toHaveBeenCalledWith([{ produto: 'Camiseta', quantidade: 1, precoUnitario: 10 }]);
    expect(storage.limparVendas).toHaveBeenCalled();
  });

  it('restaura os registros persistidos ao inicializar', () => {
    const storage = TestBed.inject(LocalStorageService) as jasmine.SpyObj<LocalStorageService>;
    storage.recuperarVendas.and.returnValue([{ produto: 'Camiseta', quantidade: 2, precoUnitario: 10 }]);

    component.ngOnInit();

    expect(component.dadosCarregados).toBeTrue();
    expect(component.produtos[0].produto).toBe('Camiseta');
  });

  it('exporta os agregados atualmente filtrados', () => {
    const exporter = TestBed.inject(CsvExportService) as jasmine.SpyObj<CsvExportService>;
    component.produtosFiltrados = [{ produto: 'Camiseta', quantidade: 2, valorTotal: 20, vendas: [] }];

    component.exportarAgregados();

    expect(exporter.exportarAgregados).toHaveBeenCalledWith(component.produtosFiltrados);
  });

  it('mantém os dados anteriores quando o novo CSV possui linhas inválidas', () => {
    component.atualizarDados({
      vendas: [{ produto: 'Camiseta', quantidade: 1, precoUnitario: 10 }],
      erros: []
    });

    component.atualizarDados({
      vendas: [{ produto: 'Calça', quantidade: 2, precoUnitario: 20 }],
      erros: ['Linha 2 inválida.']
    });

    expect(component.produtos.map(({ produto }) => produto)).toEqual(['Camiseta']);
    expect(component.dadosCarregados).toBeTrue();
    expect(component.tipoMensagem).toBe('erro');
    expect(component.mensagemTitulo).toBe('Não foi possível importar o arquivo. Os dados anteriores foram mantidos.');
    expect(component.mensagem).toContain('Formato de arquivo inválido');
  });

  it('não exibe dados quando o primeiro CSV é inválido', () => {
    component.atualizarDados({ vendas: [], erros: ['Linha 2 inválida.'] });

    expect(component.produtos).toEqual([]);
    expect(component.dadosCarregados).toBeFalse();
    expect(component.tipoMensagem).toBe('erro');
    expect(component.mensagemTitulo).toBe('Não foi possível importar o arquivo. Nenhum dado foi carregado.');
  });

  it('informa que os dados anteriores foram mantidos em erro de upload', () => {
    component.atualizarDados({
      vendas: [{ produto: 'Camiseta', quantidade: 1, precoUnitario: 10 }],
      erros: []
    });

    component.exibirErro('Selecione um arquivo com extensão .csv.');

    expect(component.mensagemTitulo).toBe('Não foi possível importar o arquivo. Os dados anteriores foram mantidos.');
    expect(component.mensagem).toBe('Selecione um arquivo com extensão .csv.');
  });

  it('informa quando o erro ocorre antes de qualquer dado ser carregado', () => {
    component.exibirErro('Selecione um arquivo CSV que não esteja vazio.');

    expect(component.mensagemTitulo).toBe('Não foi possível importar o arquivo. Nenhum dado foi carregado.');
    expect(component.mensagem).toBe('Selecione um arquivo CSV que não esteja vazio.');
  });
});

