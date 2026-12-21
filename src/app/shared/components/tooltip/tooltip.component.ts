import { ChangeDetectionStrategy, Component, ElementRef, HostListener, Input } from '@angular/core';

let tooltipSequence = 0;

@Component({
  selector: 'app-tooltip',
  templateUrl: './tooltip.component.html',
  styleUrls: ['./tooltip.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TooltipComponent {
  @Input() text = '';
  readonly tooltipId = `app-tooltip-${++tooltipSequence}`;
  visivel = false;
  top = 0;
  left = 0;

  constructor(private readonly elementRef: ElementRef<HTMLElement>) {}

  @HostListener('mouseenter')
  mostrar(): void {
    this.posicionar();
    this.visivel = true;
  }

  @HostListener('mouseleave')
  esconder(): void {
    this.visivel = false;
  }

  @HostListener('focusin')
  focar(): void {
    this.posicionar();
    this.visivel = true;
  }

  @HostListener('focusout')
  desfocar(): void {
    this.visivel = false;
  }

  private posicionar(): void {
    const rect = this.elementRef.nativeElement.getBoundingClientRect();
    this.left = rect.left + rect.width / 2;
    this.top = rect.top > 56 ? rect.top - 8 : rect.bottom + 8;
  }
}
