import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { CsvParseResult } from '../../../core/models/venda.model';
import { VendasService } from '../../../core/services/vendas.service';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UploadComponent {
  static readonly TAMANHO_MAXIMO_BYTES = 500 * 1024;
  @Output() readonly arquivoProcessado = new EventEmitter<CsvParseResult>();
  @Output() readonly erro = new EventEmitter<string>();

  lendo = false;

  constructor(private readonly vendasService: VendasService) {}

  selecionarArquivo(evento: Event): void {
    const input = evento.target as HTMLInputElement;
    const arquivo = input.files?.[0];

    if (!arquivo) {
      return;
    }

    if (arquivo.size === 0) {
      this.erro.emit('Selecione um arquivo CSV que não esteja vazio.');
      input.value = '';
      return;
    }

    if (arquivo.size > UploadComponent.TAMANHO_MAXIMO_BYTES) {
      this.erro.emit('O arquivo CSV deve ter no máximo 500 KB.');
      input.value = '';
      return;
    }

    this.lendo = true;
    const leitor = new FileReader();
    leitor.onload = () => {
      try {
        const conteudo = this.decodificarConteudo(leitor.result);
        const resultado = this.vendasService.parseCsv(conteudo);
        this.arquivoProcessado.emit(resultado);
      } catch (error) {
        this.erro.emit(error instanceof Error ? error.message : 'Não foi possível ler o arquivo.');
      } finally {
        this.lendo = false;
        input.value = '';
      }
    };
    leitor.onerror = () => {
      this.lendo = false;
      this.erro.emit('Não foi possível ler o arquivo.');
      input.value = '';
    };
    leitor.readAsArrayBuffer(arquivo);
  }

  private decodificarConteudo(resultado: string | ArrayBuffer | null): string {
    if (!(resultado instanceof ArrayBuffer)) {
      throw new Error('Não foi possível ler o arquivo.');
    }

    try {
      const conteudo = new TextDecoder('utf-8', { fatal: true }).decode(resultado);

      if (conteudo.includes('\u0000')) {
        throw new Error('Formato de arquivo inválido. Envie um CSV de texto.');
      }

      return conteudo;
    } catch (error) {
      if (error instanceof Error && error.message.startsWith('Formato de arquivo inválido')) {
        throw error;
      }

      throw new Error('Formato de arquivo inválido. Envie um CSV de texto.');
    }
  }
}

