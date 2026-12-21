import { Injectable } from '@angular/core';
import { VendaAgrupada } from '../models/venda.model';

@Injectable({ providedIn: 'root' })
export class CsvExportService {
  exportarAgregados(produtos: VendaAgrupada[], nomeArquivo = 'vendas-agregadas.csv'): void {
    if (!produtos.length) {
      return;
    }

    const linhas = [
      'produto;quantidade;valor_total',
      ...produtos.map(({ produto, quantidade, valorTotal }) =>
        [
          this.escaparCampo(produto),
          quantidade.toString(),
          valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
        ].join(';')
      )
    ];

    const blob = new Blob(['\uFEFF' + linhas.join('\r\n')], {
      type: 'text/csv;charset=utf-8;'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = nomeArquivo;
    link.click();

    URL.revokeObjectURL(url);
  }

  private escaparCampo(valor: string): string {
    return /[";\r\n]/.test(valor)
      ? '"' + valor.replace(/"/g, '""') + '"'
      : valor;
  }
}

