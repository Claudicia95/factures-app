"use client"
import React, {useEffect, useState} from 'react'
import { Layers } from 'lucide-react'
import Image from 'next/image'
import Wrapper from './components/Wrapper'
import { useUser } from '@clerk/nextjs'
import { createEmptyInvoice} from './actions'
import confetti from 'canvas-confetti'


export default function Page() {
  const { user } = useUser()
  const [invoiceName, setInvoiceName] = useState("")
  const [isNameValid, setIsNameValid] = useState(true)
  const email = user?.primaryEmailAddress?.emailAddress as string

  useEffect(() => {
    setIsNameValid(invoiceName.length <=64)
  }, [invoiceName])

  const handleCreateInvoice = async () => {
    try {
      if(email) {
        await createEmptyInvoice(email, invoiceName)
      }
      setInvoiceName("")
      const modal = document.getElementById('my_modal_3') as HTMLDialogElement
      if(modal) {
        modal.close()
      }
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        zIndex: 9999
      })
    }
      catch (error) {
      console.error("Erreur lors de la création de la facture :", error);
    }
  }

  return (
    <Wrapper>
      <div className="flex flex-col space-y-4">
        <h1 className="text-lg font-bold">Mes factures</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="cursor-pointer border border-accent rounded-xl flex justify-center flex-col items-center bg-base-200 p-5" 
            onClick={()=>(document.getElementById('my_modal_3') as HTMLDialogElement).showModal()}>
              <div className="font-bold text-accent-content rounded-full p-2">
                Créer une facture(max 64 caractères)
              </div>
                <div className='bg-accent-content text-accent rounded-full p-2 mt-2'>
                    <Layers className="w-6 h-6" />
                </div>
            </div>
            {/* Liste des factures*/}
          </div>


          <dialog id="my_modal_3" className="modal">
            <div className="modal-box">
              <form method="dialog">             
                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
              </form>
              <h3 className="font-bold text-lg">Nouvelle Facture </h3>

              <input className="input input-bordered w-full mt-4"
                placeholder="Nom de la facture"
                type="text"
                value={invoiceName}
                onChange={(e) => setInvoiceName(e.target.value)}
              />
              {!isNameValid && <p className="text-red-500 text-sm mt-1">Le nom de la facture doit faire entre 1 et 64 caractères.</p>}
              <button className="btn btn-primary mt-4" disabled={!isNameValid || invoiceName.length === 0} onClick={handleCreateInvoice}>
                Créer la facture
              </button>

            </div>
          </dialog>
      </div>
    </Wrapper>
  );
}
