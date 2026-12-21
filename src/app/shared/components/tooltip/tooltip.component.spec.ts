import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TooltipComponent } from './tooltip.component';

describe('TooltipComponent', () => {
  let fixture: ComponentFixture<TooltipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [TooltipComponent] }).compileComponents();
    fixture = TestBed.createComponent(TooltipComponent);
  });

  it('renderiza o texto com role de tooltip', () => {
    fixture.componentInstance.text = 'Ver detalhes';
    fixture.detectChanges();

    const tooltip = fixture.nativeElement.querySelector('[role="tooltip"]');
    expect(tooltip.textContent).toContain('Ver detalhes');
    expect(tooltip.id).toBe(fixture.componentInstance.tooltipId);
  });
});
