import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MetricCardComponent } from './metric-card.component';

describe('MetricCardComponent', () => {
  let fixture: ComponentFixture<MetricCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [MetricCardComponent] }).compileComponents();
    fixture = TestBed.createComponent(MetricCardComponent);
  });

  it('renderiza o rótulo e o valor do indicador', () => {
    fixture.componentInstance.label = 'Total geral';
    fixture.componentInstance.value = 'R$ 199,60';
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Total geral');
    expect(fixture.nativeElement.textContent).toContain('R$ 199,60');
  });
});
