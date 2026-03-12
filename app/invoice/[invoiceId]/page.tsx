"use client"

import { getInvoiceById } from "@/app/actions";
import InvoiceInfo from "@/app/components/InvoiceInfo";
import InvoiceLines from "@/app/components/InvoiceLines";
import TVAControl from "@/app/components/TVAControl";
import Wrapper from "@/app/components/Wrapper";
import { Invoice } from "@/type";
import { Trash } from "lucide-react";
import React, { useEffect, useState } from "react";

const Page = ({ params }: { params: Promise<{ invoiceId: string }> }) => {

  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [initialInvoice, setInitialInvoice] = useState<Invoice | null>(null);

  const fetchInvoice = async () => {
    try {
      const {invoiceId} = await params;
      const fetchedInvoice = await getInvoiceById(invoiceId);

      if (fetchedInvoice) {
        setInitialInvoice(fetchedInvoice);
        setInvoice(fetchedInvoice);
      }
    } catch (error) {
      console.error("Erreur lors de la récupération de la facture:", error);
    }
  };

  useEffect(() => {
    fetchInvoice()
  }, []);

  if(!invoice) return(
    <div className="flex justify-center items-center h-screen w-full" >
      <span className="font-bold">Facture Non Trouvée</span>
    </div>
  )

  return (
    <Wrapper>
      <div>
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
          <p className="badge badge-ghost badge-lg">
            <span>Facture-</span>{invoice?.id}
          </p>
          <div className="flex md:mt-0 mt-4">
       <select
            className="select select-sm select-bordered w-full"
            value={invoice?.status || 1}
            onChange={(e) =>
              setInvoice({ ...invoice!, status: Number(e.target.value) })
            }
          >
            <option value={1}>Brouillon</option>
            <option value={2}>En attente</option>
            <option value={3}>Payée</option>
      </select>

            <button className="btn btn-sm btn-info ml-4">
              Sauvegarder
            </button>
            <button className="btn btn-sm btn-info ml-4">
              <Trash className='w-4 h-4'/>
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row w-full">
          <div className="flex w-full md:w-1/3 flex-col"
          >

            <div className="mb-4 bg-base-200 rounded-xl p-5">
                <div className="flex justify-between items-center mb-4">
                  <div className="badge badge-info">Résumé des Totaux</div>
                   <TVAControl invoice={invoice} setInvoice={setInvoice} /> 
                </div>
            </div>
          <InvoiceInfo invoice={invoice} setInvoice={setInvoice} />
          </div>
         
          <div className="flex w-full md:w-2/3 flex-col"
          >        
              <InvoiceLines invoice={invoice} setInvoice={setInvoice}/>
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default Page;