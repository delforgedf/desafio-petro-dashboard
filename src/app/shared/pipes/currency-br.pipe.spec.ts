import { CurrencyBrPipe } from './currency-br.pipe';

describe('CurrencyBrPipe', () => {
  it('formata valores em moeda brasileira', () => {
    expect(new CurrencyBrPipe().transform(199.6)).toBe('R$ 199,60');
  });
});

