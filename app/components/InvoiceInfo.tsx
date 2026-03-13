import { Invoice } from '@prisma/client'
import React from 'react'

// Définition des props pour le composant
interface Props {
    invoice: Invoice             // Objet facture actuel
    setInvoice: (invoice: Invoice) => void // Fonction pour mettre à jour la facture
}

const InvoiceInfo: React.FC<Props> = ({ invoice, setInvoice }) => {

    // Gestion du changement dans les champs input/textarea
    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, // Événement du champ modifié
        field: keyof Invoice  // Champ de l'objet Invoice à mettre à jour
    ) => {
        setInvoice({
            ...invoice,       // Conserve les autres propriétés
            [field]: e.target.value // Met à jour le champ modifié
        })
    }

    // Affiche l'objet invoice actuel dans la console pour debug
    console.log(invoice)

    return (
        // Conteneur principal du formulaire de facture
        <div className='flex flex-col h-fit bg-base-200 p-5 rounded-xl mb-4 md:mb-0'>
            <div className='space-y-4'>

                {/* Section émetteur */}
                <h2 className="badge badge-info"> Emetteur </h2>

                {/* Nom de l'entreprise émettrice */}
                <input
                    type="text"
                    value={invoice.issuerName}
                    placeholder="Nom de l'entreprise émettrice"
                    className='input input-bordered w-full resize-none'
                    required
                    onChange={(e) => handleInputChange(e, 'issuerName')}
                />

                {/* Adresse de l'entreprise émettrice */}
                <textarea
                    value={invoice.issuerAddress}
                    placeholder="Adresse de l'entreprise émettrice"
                    className="textarea textarea-bordered w-full resize-none h-40"
                    rows={5}
                    required
                    onChange={(e) => handleInputChange(e, 'issuerAddress')}
                />

                {/* Section client */}
                <h2 className="badge badge-info"> Client </h2>

                {/* Nom du client */}
                <input
                    type="text"
                    value={invoice.clientName}
                    placeholder="Nom du client"
                    className='input input-bordered w-full resize-none'
                    required
                    onChange={(e) => handleInputChange(e, 'clientName')}
                />

                {/* Adresse du client */}
                <textarea
                    value={invoice.clientAddress}
                    placeholder="Adresse du client"
                    className="textarea textarea-bordered w-full resize-none h-40"
                    rows={5}
                    required
                    onChange={(e) => handleInputChange(e, 'clientAddress')}
                />

                {/* Date de la facture */}
                <h2 className="badge badge-info"> Date de la Facture </h2>
                <input
                    type="date"
                    value={invoice.invoiceDate}
                    className='input input-bordered w-full resize-none'
                    required
                    onChange={(e) => handleInputChange(e, 'invoiceDate')}
                />

                {/* Date d'échéance */}
                <h2 className="badge badge-info"> Date d'échéance </h2>
                <input
                    type="date"
                    value={invoice.dueDate}
                    className='input input-bordered w-full resize-none'
                    required
                    onChange={(e) => handleInputChange(e, 'dueDate')}
                />

            </div>
        </div>
    )
}

export default InvoiceInfo