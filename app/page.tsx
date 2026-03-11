"use client"

import React, {useEffect, useState} from 'react'
import { Layers } from 'lucide-react'
import Image from 'next/image'
import Wrapper from './components/Wrapper'
import { useUser } from '@clerk/nextjs'
import { createEmptyInvoice, getInvoicesByEmail} from './actions'
import confetti from 'canvas-confetti'
import { Invoice } from '@/type'
import InvoicesComponents from './components/InvoicesComponents'

export default function Page() {

  // Récupération de l'utilisateur connecté
  const { user } = useUser()

  // Etat pour stocker le nom de la facture à créer
  const [invoiceName, setInvoiceName] = useState("")

  // Etat permettant de vérifier si le nom de la facture est valide
  const [isNameValid, setIsNameValid] = useState(true)

  // Récupération de l'email principal de l'utilisateur
  const email = user?.primaryEmailAddress?.emailAddress as string

  // Etat contenant la liste des factures de l'utilisateur
  const [invoices, setInvoices] = useState<Invoice []>([])

  // Fonction pour récupérer les factures liées à l'email
  const fetchInvoices = async () => {
    try {
      const data = await getInvoicesByEmail(email)

      // Si des factures sont retournées, on met à jour l'état
      if(data){
        setInvoices(data)
      }
    }
    catch (error) {
      console.error("Erreur lors de la récupération des factures :", error);
    }
  }

  // Chargement des factures lorsque l'email est disponible ou change
  useEffect(() => {
    fetchInvoices()
  }, [email])

  // Vérification que le nom de la facture ne dépasse pas 64 caractères
  useEffect(() => {
    setIsNameValid(invoiceName.length <=64)
  }, [invoiceName])

  // Fonction appelée lors de la création d'une facture
  const handleCreateInvoice = async () => {
    try {

      // Création d'une facture vide associée à l'utilisateur
      if(email) {
        await createEmptyInvoice(email, invoiceName)
      }
      
      // Rafraîchissement de la liste des factures après la création
      fetchInvoices()
      // Réinitialisation du champ de saisie
      setInvoiceName("")

      // Fermeture de la fenêtre modale
      const modal = document.getElementById('my_modal_3') as HTMLDialogElement
      if(modal) {
        modal.close()
      }

      // Animation de confettis après la création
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
              <div className="font-bold text-accent rounded-full p-2">
                Créer une facture(max 64 caractères)
              </div>
                <div className='bg-accent-content text-accent rounded-full p-2 mt-2'>
                    <Layers className="w-6 h-6" />
                </div>
            </div>
          
            {/* Affichage de la liste des factures si elles existent */}
            {invoices.length > 0 && (
              invoices.map((invoice, index) => (
                <div key={index}>
                  <div>
                    <InvoicesComponents invoice={invoice} index={index} />
                  </div>
                </div>
              ))
            )}

          </div>

          {/* Fenêtre modale permettant de créer une nouvelle facture */}
          <dialog id="my_modal_3" className="modal">
            <div className="modal-box">
              <form method="dialog">             
                <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
              </form>

              <h3 className="font-bold text-lg">Nouvelle Facture </h3>

              {/* Champ de saisie du nom de facture */}
              <input className="input input-bordered w-full mt-4"
                placeholder="Nom de la facture"
                type="text"
                value={invoiceName}
                onChange={(e) => setInvoiceName(e.target.value)}
              />

              {/* Message affiché si le nom est invalide */}
              {!isNameValid && <p className="text-red-500 text-sm mt-1">Le nom de la facture doit faire entre 1 et 64 caractères.</p>}

              {/* Bouton pour lancer la création de la facture */}
              <button className="btn btn-primary mt-4" disabled={!isNameValid || invoiceName.length === 0} onClick={handleCreateInvoice}>
                Créer la facture
              </button>

            </div>
          </dialog>
      </div>
    </Wrapper>
  );
}