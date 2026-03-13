import { Invoice } from '@/type'
import React from 'react'

// Définition des propriétés attendues par le composant
interface Props {
    invoice : Invoice        // La facture à modifier
    setInvoice: (invoice: Invoice) => void  // Fonction pour mettre à jour la facture
}
 
// Composant de contrôle de la TVA
const TVAControl : React.FC<Props> = ({invoice , setInvoice}) => {

        // Gestionnaire pour l'activation/désactivation de la TVA
        const handleTvaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            setInvoice({
                ...invoice,  // On garde toutes les propriétés existantes
                vatActive: e.target.checked,  // On met à jour le statut d'activation
                vatRate: e.target.checked ? invoice.vatRate : 0  // Si désactivé, on remet le taux à 0
            })
        }

        /* Version commentée du gestionnaire de changement de taux
        const handleTvaRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            setInvoice({
                
                ...invoice,
                vatRate: parseFloat(e.target.value)
            })
        } */

        // Gestionnaire pour la modification du taux de TVA
        const handleTvaRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value

        setInvoice({
            ...invoice,  // On garde toutes les propriétés existantes
            vatRate: value === "" ? 0 : parseFloat(value)  // Si champ vide → 0, sinon conversion en nombre
        })
        }

  return (
    // Conteneur principal avec alignement horizontal
    <div className='flex items-center'>
        {/* Label pour le champ TVA */}
        <label className='block text-sm font-bold'>TVA (%)</label>
        
        {/* Interrupteur (toggle) pour activer/désactiver la TVA */}
        <input type="checkbox"
            className='toggle toggle-sm ml-2'
            onChange={handleTvaChange}      // Appelé quand on change l'état du toggle
            checked={invoice.vatActive}     // État actuel du toggle
        />
      
      {/* Affichage conditionnel du champ de saisie du taux */}
      {invoice.vatActive && (
        <input type="number"
            value={invoice.vatRate}          // Valeur actuelle du taux
            className='input input-sm input-bordered w-16 ml-2'
            onChange={handleTvaRateChange}   // Appelé quand on modifie la valeur
            min={0}                           // Empêche les valeurs négatives
        />
      )}
    </div>
  )
}

export default TVAControl