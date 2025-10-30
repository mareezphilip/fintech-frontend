import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { TransactionsListComponent } from '../transactions-list/transactions-list.component';
import { TransactionService } from '../../services/transaction.service';
import { TransactionDto } from '../../Dtos/transaction.dto';
import { NgSelectModule } from '@ng-select/ng-select';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { NewTransactionComponent } from '../new-transaction/new-transaction.component';


@Component({
  selector: 'app-transactions-page',
  imports: [FormsModule, TableModule, TransactionsListComponent, NgSelectModule, BsDatepickerModule],
  templateUrl: './transactions-page.component.html',
  styleUrl: './transactions-page.component.scss'
})
export class TransactionsPageComponent {
  selectedType: string | null = null
  selectedDate: string | null = null
  types = ["Credit", "Debit"];

  cridetTransactions:TransactionDto[] = [];
  debitTransactions:TransactionDto[] = []
  debitTotal:number = 0;
  creditTotal:number =0 ;

  transactions: TransactionDto[] = []
  constructor(private transactionService: TransactionService, private dialog: MatDialog) {

  }
  ngOnInit() {
    this.transactionService.transactions$.subscribe(data => {
      this.transactions = data;
      this.TransactionsSummary()
    });

    this.getTransactions()
  }

onTypeClear() {
   this.selectedType = null;
   this.getTransactions()
}
  onTypeChange(type: string) {
    this.selectedType = type
    console.log("typeee", this.selectedType)
    this.getTransactions()
  }

  onDateChange(date: Date) {
    console.log("dateee", this.selectedDate)
    this.getTransactions();
  }
  getTransactions() {
    this.transactionService.getTransactions(this.selectedType, this.selectedDate).subscribe(res => {
       this.transactionService.updateTransactions(res);
       
    })


  }

  openAddTransactionDialog() {
    const dialogref = this.dialog.open(NewTransactionComponent, {
      disableClose: true,
      width: '900px'
    })
  }


 TransactionsSummary(){
  console.log("transactions" , this.transactions)
    this.debitTransactions = this.transactions.filter(t => t.type === 'Debit');
    this.cridetTransactions = this.transactions.filter(t => t.type === 'Credit');
  
      this.debitTotal = this.debitTransactions.reduce((sum, t) => sum + t.amount!, 0);
      this.creditTotal = this.cridetTransactions.reduce((sum, t) => sum + t.amount!, 0)
   
  }
 
}
