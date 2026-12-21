import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CurrencyBrPipe } from './pipes/currency-br.pipe';
import { PageFooterComponent } from './components/page-footer/page-footer.component';
import { PageHeaderComponent } from './components/page-header/page-header.component';
import { SideMenuComponent } from './components/side-menu/side-menu.component';
import { MetricCardComponent } from './components/metric-card/metric-card.component';
import { PanelComponent } from './components/panel/panel.component';
import { PanelHeaderComponent } from './components/panel-header/panel-header.component';
import { FeedbackMessageComponent } from './components/feedback-message/feedback-message.component';
import { TooltipComponent } from './components/tooltip/tooltip.component';

@NgModule({
  declarations: [
    CurrencyBrPipe,
    PageFooterComponent,
    PageHeaderComponent,
    SideMenuComponent,
    MetricCardComponent,
    PanelComponent,
    PanelHeaderComponent,
    FeedbackMessageComponent,
    TooltipComponent
  ],
  imports: [CommonModule, RouterModule],
  exports: [
    CurrencyBrPipe,
    PageFooterComponent,
    PageHeaderComponent,
    SideMenuComponent,
    MetricCardComponent,
    PanelComponent,
    PanelHeaderComponent,
    FeedbackMessageComponent,
    TooltipComponent
  ]
})
export class SharedModule {}
