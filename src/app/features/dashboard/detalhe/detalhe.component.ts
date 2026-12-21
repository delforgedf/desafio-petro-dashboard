import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { VendaAgrupada } from '../../../core/models/venda.model';

@Component({
  selector: 'app-detalhe',
  template: `
    <div *ngIf="resumo" class="detail-modal">
      <div class="detail-heading"><h2>{{ resumo.produto }}</h2><button type="button" class="close-button" (click)="modalRef.hide()" aria-label="Fechar detalhes">&times;</button></div>
      <p>Quantidade vendida: <strong>{{ resumo.quantidade }}</strong></p>
      <p>Valor total: <strong>{{ resumo.valorTotal | currencyBr }}</strong></p>
      <h3>Registros importados</h3>
      <ul>
        <li *ngFor="let venda of resumo.vendas">{{ venda.quantidade }} unidade(s) · {{ venda.precoUnitario | currencyBr }}</li>
      </ul>
    </div>
  `,
  styleUrls: ['./detalhe.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetalheComponent {
  @Input() resumo: VendaAgrupada | null = null;

  constructor(public readonly modalRef: BsModalRef) {}
}

