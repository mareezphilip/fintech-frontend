import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { NewTransactionComponent } from './components/new-transaction/new-transaction.component';
import { TransactionRoutingModule } from './transaction-routing.module';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
    NewTransactionComponent,
    TransactionRoutingModule,
    BsDatepickerModule.forRoot(),

  ],
  exports:[
    FormsModule,
  ]
})
export class TransactionsModule { }
