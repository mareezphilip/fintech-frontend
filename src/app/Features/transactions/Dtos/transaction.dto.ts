export class TransactionDto {
  type: string | null;
  description: string;
  amount:number | null;
  date?:string ;
  

  constructor(data?: Partial<TransactionDto>) {
    this.type = data?.type ?? null
    this.description = data?.description ?? ''
    this.date = data?.date ?? ''
    this.amount = data?.amount ?? null
  }
}