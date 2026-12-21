import { VendaAgrupada } from '../models/venda.model';
import { CsvExportService } from './csv-export.service';

describe('CsvExportService', () => {
  let service: CsvExportService;
  let createObjectUrl: jasmine.Spy;
  let revokeObjectUrl: jasmine.Spy;
  let anchor: HTMLAnchorElement;

  beforeEach(() => {
    service = new CsvExportService();
    createObjectUrl = spyOn(URL, 'createObjectURL').and.returnValue('blob:export');
    revokeObjectUrl = spyOn(URL, 'revokeObjectURL');
    anchor = document.createElement('a');
    spyOn(document, 'createElement').and.returnValue(anchor);
    spyOn(anchor, 'click');
  });

  it('gera um CSV agregado com campos escapados', async () => {
    const produto: VendaAgrupada = {
      produto: 'Kit; "completo"',
      quantidade: 2,
      valorTotal: 49.9,
      vendas: []
    };

    service.exportarAgregados([produto]);

    const blob = (createObjectUrl.calls.mostRecent().args[0] as Blob);
    const conteudo = await blob.text();

    expect(conteudo).toContain('produto;quantidade;valor_total');
    expect(conteudo).toContain('"Kit; ""completo""";2;49,90');
    expect(anchor.download).toBe('vendas-agregadas.csv');
    expect(anchor.click).toHaveBeenCalled();
    expect(revokeObjectUrl).toHaveBeenCalledWith('blob:export');
  });

  it('não cria arquivo quando não há agregados', () => {
    service.exportarAgregados([]);

    expect(createObjectUrl).not.toHaveBeenCalled();
  });
});
