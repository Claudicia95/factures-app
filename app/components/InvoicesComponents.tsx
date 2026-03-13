import { Invoice } from '@/type';
import { CheckCircle, Clock, FileText, SquareArrowDownRight, XCircle } from 'lucide-react';
import Link from 'next/link';
import React from 'react'

// Définition des propriétés attendues par le composant
type InvoicesComponentsProps = {
    invoice: Invoice;  // La facture à afficher
    index: number;     // Index de la facture dans la liste
}

// Fonction qui retourne le badge correspondant au statut de la facture
const getStatusBadge = (status: number) => {
  switch (status) {
    case 1:  // Statut brouillon
      return <div className='badge badge-warning'>
        <FileText className='w-4 mr-2' />
        Brouillon
        </div>;
    case 2:  // Statut en attente
      return <div className='badge badge-info'>
        <Clock className='w-4 mr-2' />
        En attente
        </div>;
    case 3:  // Statut payée
      return <div className='badge badge-success'>
        <CheckCircle className='w-4 mr-2' />
        Payée
        </div>;
    case 4:  // Statut annulée
      return <div className='badge badge-error'>
        <XCircle className='w-4 mr-2' />
        Annulée
        </div>;
    case 5:  // Statut impayé
      return <div className='badge badge-destructive'>
        <XCircle className='w-4 mr-2' />
        Impayé
        </div>;
    default:  // Statut inconnu
      return <div className='badge'>
        <XCircle className='w-4 mr-2' />
        Indefinis
        </div>
  }
};

// Composant principal qui affiche une carte de facture
const InvoicesComponents : React.FC<InvoicesComponentsProps> = ({ invoice, index }) => {
    
    // Fonction pour calculer le total TTC de la facture
    const calculeTotals = () => {
        // Calcul du total HT à partir des lignes de la facture
        const totalHT = invoice?.lines?.reduce((acc, line) => {
            const quantity = line.quantity ?? 0;      // Quantité (0 par défaut)
            const unitPrice = line.unitPrice ?? 0;     // Prix unitaire (0 par défaut)
            return acc + (quantity * unitPrice);
        }, 0);

        // Calcul de la TVA et du total TTC
        const totalVAT = totalHT * (invoice.vatRate / 100);
        return totalHT + totalVAT;
    }

  return (
    // Conteneur principal de la carte
    <div className='border border-info rounded-xl flex justify-center flex-col items-center bg-base-200 p-5'>
      {/* En-tête de la carte avec le statut et le bouton d'action */}
      <div className='flex justify-between items-center w-full'>
        <div>{getStatusBadge(invoice.status)}</div>  {/* Affichage du badge de statut */}
        <Link href={`/invoice/${invoice.id}`} className='btn btn-info btn-sm' >  {/* Lien vers les détails */}
          Plus
          <SquareArrowDownRight className='w-4' />
        </Link>
      </div>
      
      {/* Corps de la carte avec les informations de la facture */}
      <div className='font-bold text-info-content rounded-full p-2 mt-2'>
        <div className=''>
            <div className='stat-title'>
                <div className='uppercase text-sm'>FACT-{invoice.id}</div>  {/* Référence de la facture */}
                <div>
                    <div className='stat-value'>
                        {calculeTotals().toFixed(2)} XFA  {/* Montant total TTC */}
                    </div>
                    <div className='stat-desc'>
                        {invoice.name}  {/* Nom/description de la facture */}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default InvoicesComponents;