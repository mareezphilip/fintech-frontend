import { Routes } from '@angular/router';

export const routes: Routes = [{
    path: '',
    redirectTo: 'transactions',
    pathMatch: 'full'
  },
  {
    path: 'transactions',
    loadChildren: () =>
      import('./Features/transactions/transactions.module').then(m => m.TransactionsModule)
  }];
