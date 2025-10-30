import { Component } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { TransactionDto } from '../../Dtos/transaction.dto';
import { FormsModule, NgForm } from '@angular/forms';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { TransactionService } from '../../services/transaction.service';
import { formatDate, NgClass, NgIf, NgStyle , CommonModule } from '@angular/common';
import { MatDialogContent, MatDialogRef } from "@angular/material/dialog";
import { MatDialogActions } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-new-transaction',
  imports: [NgSelectModule, FormsModule, BsDatepickerModule, MatDialogContent, MatDialogActions , NgClass , NgIf ,CommonModule, NgStyle],
  templateUrl: './new-transaction.component.html',
  styleUrl: './new-transaction.component.scss',
  standalone: true
})
export class NewTransactionComponent {

  constructor(private transactionService: TransactionService, private toastr: ToastrService,
    private dialogRef: MatDialogRef<NewTransactionComponent>
  ) { }
  transactiontypes = ["Credit", "Debit"];
  submitted:boolean = false;

  transactionDto = new TransactionDto()

  onTypeClear(){
    this.transactionDto.type = null;
  }

  addTransaction(form: NgForm) {
    this.submitted = true;
    if (form.invalid) {
      form.control.markAllAsTouched();
    }
    else {
      const payload = { ...this.transactionDto };
      delete payload.date
      this.transactionService.Addtransaction(payload).subscribe(res => {
        console.log("saved succssfully")
        this.submitted = false;
        this.toastr.success('Transaction added successfully!');
        this.dialogRef.close(false);
        const currentList = this.transactionService.getCurrentTransactions();
        const updatedList = [...currentList, res];
        this.transactionService.updateTransactions(updatedList);

      }
      )
    }
  }



  closeDialog() {
    this.dialogRef.close(false);
  }
}
