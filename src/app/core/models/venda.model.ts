export interface Venda {
  produto: string;
  quantidade: number;
  precoUnitario: number;
}

export interface VendaAgrupada {
  produto: string;
  quantidade: number;
  valorTotal: number;
  vendas: Venda[];
}

export interface CsvParseResult {
  vendas: Venda[];
  erros: string[];
}

