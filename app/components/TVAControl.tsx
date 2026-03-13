import { Invoice } from '@/type'
import React from 'react'


interface Props {
    invoice : Invoice
    setInvoice: (invoice: Invoice) => void
}
 
const TVAControl : React.FC<Props> = ({invoice , setInvoice}) => {

        const handleTvaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            setInvoice({

                ...invoice,
                vatActive:e.target.checked,
                vatRate: e.target.checked ? invoice.vatRate: 0
            })
        }

        /* const handleTvaRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            setInvoice({
                
                ...invoice,
                vatRate: parseFloat(e.target.value)
            })
        } */

        const handleTvaRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value

        setInvoice({
            ...invoice,
            vatRate: value === "" ? 0 : parseFloat(value)
        })
        }

  return (
    <div className='flex items-center'>
        <label className='block text-sm font-bold'>TVA (%)</label>
        <input type="checkbox"
            className='toggle toggle-sm ml-2'
            onChange={handleTvaChange}
            checked={invoice.vatActive}
        />
      {invoice.vatActive && (
        <input type="number"
            value={invoice.vatRate}
            className='input input-sm input-bordered w-16 ml-2'
            onChange={handleTvaRateChange}
            min={0}
        />
      )}
    </div>
  )
}

export default TVAControl
