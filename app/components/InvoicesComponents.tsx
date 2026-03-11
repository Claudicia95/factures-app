import { Invoice } from '@/type';
import { CheckCircle, Clock, FileText, SquareArrowDownRight, XCircle } from 'lucide-react';
import Link from 'next/dist/client/link';
import React from 'react'

type InvoicesComponentsProps = {
    invoice: Invoice;
    index: number;
}
const getStatusBadge = (status: number) => {
  switch (status) {
    case 1:
      return <div className='badge badge-warning'>
        <FileText className='w-4 mr-2' />
        Brouillon
        </div>;
    case 2:
      return <div className='badge badge-info'>
        <Clock className='w-4 mr-2' />
        En attente
        </div>;
    case 3:
      return <div className='badge badge-success'>
        <CheckCircle className='w-4 mr-2' />
        Payée
        </div>;
    case 4:
      return <div className='badge badge-error'>
        <XCircle className='w-4 mr-2' />
        Annulée
        </div>;
    case 5:
      return <div className='badge badge-destructive'>
        <XCircle className='w-4 mr-2' />
        Impayé
        </div>;
    default:
      return <div className='badge'>
        <XCircle className='w-4 mr-2' />
        Indefinis
        </div>
  }
};

const InvoicesComponents : React.FC<InvoicesComponentsProps> = ({ invoice, index }) => {
    
    const calculeTotals = () => {
        const totalHT = invoice?.lines?.reduce((acc, line) => {
            const quantity = line.quantity ?? 0;
            const unitPrice = line.unitPrice ?? 0;
            return acc + (quantity * unitPrice);
        }, 0);

        const totalVAT = totalHT * (invoice.vatRate / 100);
        return totalHT + totalVAT;
    }

  return (
    <div className='border border-accent rounded-xl flex justify-center flex-col items-center bg-base-200 p-5'>
      <div className='flex justify-between items-center w-full'>
        <div>{getStatusBadge(invoice.status)}</div>
        <Link href={`/invoices/${invoice.id}`} className='btn btn-accent btn-sm' >
          Plus
          <SquareArrowDownRight className='w-4' />
        </Link>
      </div>
      <div className='font-bold text-accent-content rounded-full p-2 mt-2'>
        <div className=''>
            <div className='stat-title'>
                <div className='uppercase text-sm'>FACT-{invoice.id}</div>
                <div>
                    <div className='stat-value'>
                        {calculeTotals().toFixed(2)} XFA
                    </div>
                    <div className='stat-desc'>
                        {invoice.name}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default InvoicesComponents
