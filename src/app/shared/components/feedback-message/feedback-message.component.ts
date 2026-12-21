import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

export type FeedbackMessageType = 'success' | 'warning' | 'error' | 'info';

@Component({
  selector: 'app-feedback-message',
  templateUrl: './feedback-message.component.html',
  styleUrls: ['./feedback-message.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FeedbackMessageComponent {
  @Input() title = '';
  @Input() message = '';
  @Input() type: FeedbackMessageType = 'info';

  get liveRole(): 'alert' | 'status' {
    return this.type === 'error' ? 'alert' : 'status';
  }
}
