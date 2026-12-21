import { LocalStorageService } from './local-storage.service';

describe('LocalStorageService', () => {
  let service: LocalStorageService;

  beforeEach(() => {
    localStorage.clear();
    service = new LocalStorageService();
  });

  it('salva e recupera somente registros válidos', () => {
    const vendas = [{ produto: 'Camiseta', quantidade: 2, precoUnitario: 10 }];

    service.salvarVendas(vendas);

    expect(service.recuperarVendas()).toEqual(vendas);
  });

  it('descarta payload corrompido', () => {
    localStorage.setItem('petro-dashboard:last-sales:v1', '{invalido');

    expect(service.recuperarVendas()).toBeNull();
    expect(localStorage.getItem('petro-dashboard:last-sales:v1')).toBeNull();
  });

  it('descarta registro com número fora do limite', () => {
    localStorage.setItem('petro-dashboard:last-sales:v1', JSON.stringify({
      version: 1,
      savedAt: new Date().toISOString(),
      vendas: [{ produto: 'Camiseta', quantidade: 1000001, precoUnitario: 10 }]
    }));

    expect(service.recuperarVendas()).toBeNull();
  });
});
