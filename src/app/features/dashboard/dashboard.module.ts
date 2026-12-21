import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ChartModule } from 'primeng/chart';
import { ModalModule } from 'ngx-bootstrap/modal';
import { SharedModule } from '../../shared/shared.module';
import { DashboardComponent } from './dashboard.component';
import { UploadComponent } from './upload/upload.component';
import { DetalheComponent } from './detalhe/detalhe.component';
import { SalesTableComponent } from './components/sales-table/sales-table.component';
import { SalesChartComponent } from './components/sales-chart/sales-chart.component';

const routes: Routes = [{ path: '', component: DashboardComponent }];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    RouterModule.forChild(routes),
    TableModule,
    InputTextModule,
    ChartModule,
    ModalModule.forRoot()
  ],
  providers: [],
  exports: [DashboardComponent],
  entryComponents: [DetalheComponent],
  declarations: [
    DashboardComponent,
    UploadComponent,
    DetalheComponent,
    SalesTableComponent,
    SalesChartComponent
  ]
})
export class DashboardModule {}

