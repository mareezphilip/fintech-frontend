import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { TransactionDto } from '../../Dtos/transaction.dto';
import { Input } from '@angular/core';
import { SortEvent } from 'primeng/api';


@Component({
  selector: 'app-transactions-list',
  imports: [TableModule , FormsModule],
  templateUrl: './transactions-list.component.html',
  styleUrl: './transactions-list.component.scss'
})
export class TransactionsListComponent {


customSort(event: SortEvent) {
    const data = event.data ?? [];
    data.sort((a: any, b: any) => {
      const v1 = a[event.field!];
      const v2 = b[event.field!];
      const t1 = v1 ? new Date(v1).getTime() : -Infinity;
      const t2 = v2 ? new Date(v2).getTime() : -Infinity;
      const result = t1 < t2 ? -1 : t1 > t2 ? 1 : 0;
      return (event.order ?? 1) * result;
    });
  }
  @Input() transactions:TransactionDto[] =[] 
}
