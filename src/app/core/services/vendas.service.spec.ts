import { TestBed } from '@angular/core/testing';
import { VendasService } from './vendas.service';

describe('VendasService', () => {
  let service: VendasService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VendasService);
  });

  it('faz o parsing e converte os tipos do CSV', () => {
    const resultado = service.parseCsv(
      'produto,quantidade,preco_unitario\nCamiseta,3,49.90'
    );

    expect(resultado.vendas).toEqual([
      { produto: 'Camiseta', quantidade: 3, precoUnitario: 49.9 }
    ]);
    expect(resultado.erros).toEqual([]);
  });

  it('rejeita cabeçalho inválido', () => {
    expect(() => service.parseCsv('nome,quantidade,preco\nCamiseta,3,49.90'))
      .toThrowError('Formato de arquivo inválido. Use a planilha de modelo para o upload.');
  });

  it('retorna vazio para CSV sem registros', () => {
    expect(service.parseCsv('produto,quantidade,preco_unitario').vendas).toEqual([]);
  });

  it('informa linhas inválidas sem interromper as linhas válidas', () => {
    const resultado = service.parseCsv(
      'produto,quantidade,preco_unitario\nCamiseta,3,49.90\nCalça,abc,99.90'
    );

    expect(resultado.vendas.length).toBe(1);
    expect(resultado.erros).toEqual([
      'Linha 3 inválida: a quantidade deve ser um número inteiro entre 1 e 1000000.'
    ]);
  });

  it('rejeita campos numéricos vazios e números fora do limite seguro', () => {
    const resultado = service.parseCsv(
      'produto,quantidade,preco_unitario\nCamiseta,1,\nCalça,9007199254740992,10'
    );

    expect(resultado.vendas).toEqual([]);
    expect(resultado.erros).toEqual([
      'Linha 2 inválida: o preço unitário deve estar entre 0 e 1000000000.',
      'Linha 3 inválida: a quantidade deve ser um número inteiro entre 1 e 1000000.'
    ]);
  });

  it('aceita campos entre aspas e vírgulas dentro do nome do produto', () => {
    const resultado = service.parseCsv(
      'produto,quantidade,preco_unitario\n"Kit, completo",2,49.90'
    );

    expect(resultado.vendas[0]).toEqual({
      produto: 'Kit, completo',
      quantidade: 2,
      precoUnitario: 49.9
    });
  });

  it('agrupa produtos ignorando maiúsculas, minúsculas e espaços excedentes', () => {
    const agrupadas = service.agruparPorProduto([
      { produto: ' Gasolina Comum ', quantidade: 2, precoUnitario: 5 },
      { produto: 'gasolina comum', quantidade: 3, precoUnitario: 5 }
    ]);

    expect(agrupadas).toHaveSize(1);
    expect(agrupadas[0]).toEqual(jasmine.objectContaining({
      produto: ' Gasolina Comum ',
      quantidade: 5,
      valorTotal: 25
    }));
  });

  it('agrupa por produto e calcula os indicadores', () => {
    const agrupadas = service.agruparPorProduto([
      { produto: 'Camiseta', quantidade: 3, precoUnitario: 49.9 },
      { produto: 'Camiseta', quantidade: 1, precoUnitario: 49.9 },
      { produto: 'Calça', quantidade: 2, precoUnitario: 99.9 }
    ]);

    expect(agrupadas[0]).toEqual(jasmine.objectContaining({
      produto: 'Camiseta', quantidade: 4, valorTotal: 199.6
    }));
    expect(service.calcularTotalGeral(agrupadas)).toBeCloseTo(399.4);
    expect(service.obterMaisVendido(agrupadas)?.produto).toBe('Camiseta');
  });
});

