import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TransactionDto } from '../Dtos/transaction.dto';
import { BehaviorSubject, Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  baseUrl = 'http://localhost:8080/transactions';
  constructor(private http: HttpClient) { }


    private transactionsSubject = new BehaviorSubject<TransactionDto[]>([]);
  transactions$ = this.transactionsSubject.asObservable();

  updateTransactions(transactions: TransactionDto[]) {
    this.transactionsSubject.next(transactions);
  }

  Addtransaction(obj: TransactionDto): Observable<any> {
    return this.http.post(`${this.baseUrl}/AddTransaction`, obj)
  }

    getCurrentTransactions(): TransactionDto[] {
    return this.transactionsSubject.getValue();
  }
  getTransactions(type: string | null, date: string |null): Observable<any> {
    let url = `${this.baseUrl}/AllTransactions`
    const params: any = {};

    if (type) params.type = type;
    if (date) params.date = date;

    return this.http.get(url, { params });

  }
}
