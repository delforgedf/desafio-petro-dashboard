import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeedbackMessageComponent } from './feedback-message.component';

describe('FeedbackMessageComponent', () => {
  let fixture: ComponentFixture<FeedbackMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ declarations: [FeedbackMessageComponent] }).compileComponents();
    fixture = TestBed.createComponent(FeedbackMessageComponent);
  });

  it('usa alerta assertivo para erros', () => {
    fixture.componentInstance.message = 'Arquivo inválido';
    fixture.componentInstance.type = 'error';
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="alert"]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('[aria-live="assertive"]')).not.toBeNull();
  });
});
