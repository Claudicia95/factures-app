// Importation du type Invoice défini dans le projet
import { Invoice } from '@/type'

// Importation du type InvoiceLine généré par Prisma
import { InvoiceLine } from '@prisma/client'

// Importation des icônes utilisées dans les boutons
import { Plus, Trash } from 'lucide-react'

// Importation de React
import React from 'react'


// Définition des propriétés que le composant va recevoir
interface Props {
    // Objet facture contenant toutes les informations
    invoice : Invoice

    // Fonction permettant de mettre à jour la facture dans le state parent
    setInvoice: (invoice: Invoice) => void
}

// Déclaration du composant React
const InvoiceLines :React.FC<Props> = ({invoice , setInvoice}) => {

    // Fonction pour ajouter une nouvelle ligne de produit/service
    const handleAddLine = () => {

        // Création d'une nouvelle ligne de facture
        const newLine : InvoiceLine ={
            // Génération d'un id unique basé sur la date actuelle
            id:`${Date.now()}`,

            // Description vide par défaut
            description:"",

            // Quantité par défaut
            quantity:1,

            // Prix unitaire par défaut
            unitPrice:0,

            // Association de la ligne à la facture actuelle
            invoiceId:invoice.id
        }

        // Mise à jour du state invoice avec la nouvelle ligne ajoutée
        setInvoice({
            ...invoice,
            lines:[...invoice.lines, newLine]
        })
    }

    // Fonction qui gère la modification de la quantité
    const handleQuantityChange = ( index:number, value:string) => {

        // Copie du tableau des lignes existantes
        const updateLines = [...invoice.lines]

        // Mise à jour de la quantité de la ligne concernée
        // Si le champ est vide on met 0 sinon on convertit en nombre
        updateLines[index].quantity = value === "" ? 0 : parseInt(value)

        // Mise à jour du state invoice
        setInvoice({...invoice, lines: updateLines})
    }

    // Fonction qui gère la modification de la description
        const handleDescriptionChange = ( index:number, value:string) => {

        // Copie des lignes
        const updateLines = [...invoice.lines]

        // Mise à jour de la description
        updateLines[index].description = value 

        // Mise à jour du state
        setInvoice({...invoice, lines: updateLines})
    }

    // Fonction qui gère la modification du prix unitaire
        const handleUnitPriceChange = ( index:number, value:string) => {

        // Copie des lignes
        const updateLines = [...invoice.lines]

        // Mise à jour du prix
        // Si vide => 0 sinon conversion en nombre décimal
        updateLines[index].unitPrice = value === "" ? 0 : parseFloat(value)

        // Mise à jour du state
        setInvoice({...invoice, lines: updateLines})
                        
    }

    // Fonction pour supprimer une ligne
        const handleRemoveLine = ( index:number) => {

        // Filtrer toutes les lignes sauf celle qui correspond à l'index
        const updateLines = invoice.lines.filter((_, i) => i !== index)

        // Mise à jour du state invoice
        setInvoice({...invoice, lines: updateLines})                     

    }
    
  return (

      // Conteneur principal
      <div className='h-fit bg-base-200 p-5 rounded-xl w-full'>

        {/* Header du tableau */}
        <div className='flex justify-between items-center mb-4'>

            {/* Titre */}
            <h2 className='badge badge-info'> Produits / Services</h2>

            {/* Bouton pour ajouter une ligne */}
            <button className='btn btn-sm btn-info'
            onClick={handleAddLine}              
                >
                <Plus className="w-4 h-4"/>
                Ajouter
            </button>
      </div>

      {/* Conteneur scrollable pour le tableau */}
      <div className='scrollable'>

            {/* Tableau des lignes de facture */}
            <table className='table table-zebra w-full'>

            {/* En-tête du tableau */}
            <thead className="sticky top-0 bg-base-200 uppercase">
                <tr>
                     <th>Quantité</th>
                    <th>Description</th>
                    <th>Prix Unitaire</th>
                    <th>Montant (HT)</th>
                    <th></th>
                </tr>
            </thead>

            {/* Corps du tableau */}
            <tbody>

                {/* Parcours de toutes les lignes de facture */}
                {invoice.lines.map((line, index) => (

                    <tr key={line.id}>

                       {/* Champ quantité */}
                       <td>
                         <input type="number" 
                         value={line.quantity}
                         className='input input-sm input-bordered w-full min={0}'
                         onChange={(e) => handleQuantityChange (index, e.target.value)}/>
                       </td>

                       {/* Champ description */}
                       <td>
                         <input type="text" 
                         value={line.description}
                         className='input input-sm input-bordered w-full min={0}'
                         onChange={(e) => handleDescriptionChange (index, e.target.value)}/>

                       </td>

                       {/* Champ prix unitaire */}
                       <td>
                         <input type="number" 
                         value={line.unitPrice}
                         className='input input-sm input-bordered w-full min={0} step={0.01}'
                         onChange={(e) => handleUnitPriceChange (index, e.target.value)}/>
                       </td>

                       {/* Calcul du montant total pour la ligne */}
                       <td className='font-bold '>
                            {(line.quantity * line.unitPrice).toFixed(2)} XFA                    
                       </td>

                        {/* Bouton de suppression */}
                        <td>
                            <button onClick={() => handleRemoveLine(index)}
                            className='btn btn-sm btn-circle btn-info'>
                                <Trash className="w-4"/>
                            </button>
                        </td>

                    </tr>
                ))}

            </tbody>
        </table>
      </div>

    </div>
  )
}

export default InvoiceLines
