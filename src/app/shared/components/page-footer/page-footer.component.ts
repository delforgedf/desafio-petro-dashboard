import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-page-footer',
  template: `<footer class="page-footer">Petro Dashboard · Processamento seguro no navegador</footer>`,
  styleUrls: ['./page-footer.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PageFooterComponent {}

