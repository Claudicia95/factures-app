import { Invoice } from '@prisma/client'
import React from 'react'

interface Props {
    invoice : Invoice
    setInvoice: (invoice: Invoice) => void
}
const InvoiceInfo : React.FC<Props> = ({invoice , setInvoice}) => {
    const handleInputChaange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, field : string) => {
        setInvoice({...invoice, [field]: e.target.value })
    } 

console.log(invoice)    

  return (
    <div className='flex flex-col h-fit bg-base-200 p-5 rounded-xl mb-4 md:mb-0'>
      <div className='space-y-4'>
        <h2 className="badge badge-info"> Emetteur </h2>
        <input type="text" 
            value={invoice?.issuerName}
            placeholder="Nom de l'entreprise émettrice"
            className='input input-bordered w-full resize-none'
            required
            onChange={(e) => handleInputChaange(e, 'issuerName')}
        />
        <textarea 
            value={invoice?.issuerAddress}
            placeholder="Adresse de l'entreprise émettrice"
            className="textarea textarea-bordered w-full resize-none h-40"
            rows={5}
            required
            onChange={(e) => handleInputChaange(e, 'issuerAddress')}
            >
        </textarea>

        <h2 className="badge badge-info"> Client </h2>
        <input type="text" 
            value={invoice?.clientName}
            placeholder="Nom de l'entreprise émettrice"
            className='input input-bordered w-full resize-none'
            required
            onChange={(e) => handleInputChaange(e, 'clientName')}
        />       
        <textarea 
            value={invoice?.clientAddress}
            placeholder="Adresse de l'entreprise émettrice"
            className="textarea textarea-bordered w-full resize-none h-40"
            rows={5}
            required
            onChange={(e) => handleInputChaange(e, 'clientAddress')}
            >
        </textarea>

        <h2 className="badge badge-info"> Date de la Facture </h2>
        <input type="date" 
            value={invoice?.invoiceDate}
            placeholder="Nom de l'entreprise émettrice"
            className='input input-bordered w-full resize-none'
            required
            onChange={(e) => handleInputChaange(e, 'invoiceDate')}
        />

        <h2 className="badge badge-info"> Date d'échéance </h2>
        <input type="date" 
            value={invoice?.dueDate}
            placeholder="Nom de l'entreprise émettrice"
            className='input input-bordered w-full resize-none'
            required
            onChange={(e) => handleInputChaange(e, 'dueDate')}
        />

      </div>
    </div>
  )
}

export default InvoiceInfo
