"use client"; // Indique que ce composant est exécuté côté client (Next.js App Router)

// Importation des actions serveur pour manipuler les factures
import { deleteInvoice, getInvoiceById, updateInvoice } from "@/app/actions";

// Importation des composants utilisés dans la page
import InvoiceInfo from "@/app/components/InvoiceInfo";
import InvoiceLines from "@/app/components/InvoiceLines";
import InvoicePDF from "@/app/components/InvoicePDF";
import TVAControl from "@/app/components/TVAControl";
import Wrapper from "@/app/components/Wrapper";

// Importation des types TypeScript
import { Invoice, Totals } from "@/type";

// Importation des icônes
import { Save, Trash } from "lucide-react";

// Hook de navigation Next.js
import { useRouter } from "next/navigation";

// Importation des hooks React
import React, { useEffect, useState } from "react";

// Composant principal de la page
const Page = ({ params }: { params: Promise<{ invoiceId: string }> }) => {

  // State contenant la facture actuelle
  const [invoice, setInvoice] = useState<Invoice | null>(null);

  // State contenant la facture initiale (pour comparer les modifications)
  const [initialInvoice, setInitialInvoice] = useState<Invoice | null>(null);

  // State contenant les totaux calculés
  const [totals, setTotals] = useState<Totals | null>(null);

  // State permettant de savoir si la facture est déjà sauvegardée
  const [sauvegarder, setSauvegarder] = useState(true);

  // State pour gérer l'état de chargement lors de la sauvegarde
  const [isLoading, setIsLoading] = useState(false);

  // Router Next.js pour naviguer entre les pages
  const router = useRouter();

  // Fonction permettant de récupérer la facture depuis la base
  const fetchInvoice = async () => {
    try {

      // Récupération de l'id depuis les paramètres
      const { invoiceId } = await params;

      // Appel de l'action serveur pour récupérer la facture
      const fetchedInvoice = await getInvoiceById(invoiceId);

      // Si la facture existe
      if (fetchedInvoice) {

        // On stocke la version initiale
        setInitialInvoice(fetchedInvoice);

        // On stocke la facture actuelle
        setInvoice(fetchedInvoice);
      }

    } catch (error) {

      // Gestion des erreurs
      console.error("Erreur lors de la récupération de la facture:", error);
    }
  };

  // useEffect exécuté une seule fois au chargement du composant
  useEffect(() => {
    fetchInvoice();
  }, []);

  // useEffect pour recalculer les totaux lorsque la facture change
  useEffect(() => {

    // Si aucune facture, on sort
    if (!invoice) return;

    // Calcul du total HT
    const ht = invoice.lines.reduce(
      (acc, { quantity, unitPrice }) => acc + quantity * unitPrice,
      0,
    );

    // Calcul de la TVA
    const tva = invoice.vatActive ? ht * (invoice.vatRate / 100) : 0;

    // Mise à jour des totaux
    setTotals({ totalHT: ht, totalVAT: tva, totalTTC: ht + tva });

  }, [invoice]);

  // Fonction qui gère le changement de statut de la facture
  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {

    // Conversion de la valeur sélectionnée en nombre
    const newStatus = parseInt(e.target.value);

    if (invoice) {

      // Création d'une nouvelle facture avec le nouveau statut
      const updatedInvoice = { ...invoice, status: newStatus };

      // Mise à jour du state
      setInvoice(updatedInvoice);
    }
  };

  // useEffect pour vérifier si la facture a été modifiée
  useEffect(() => {

    // Comparaison entre la facture actuelle et la facture initiale
    setSauvegarder(JSON.stringify(invoice) === JSON.stringify(initialInvoice));

  }, [invoice, initialInvoice]);

  // Fonction pour sauvegarder la facture
  const handleSave = async () => {

    // Si aucune facture on sort
    if (!invoice) return;

    // Activation du loading
    setIsLoading(true);

    try {

      // Mise à jour de la facture en base
      await updateInvoice(invoice);

      // Récupération de la facture mise à jour
      const updatedInvoice = await getInvoiceById(invoice.id);

      if (updatedInvoice) {

        // Mise à jour du state
        setInvoice(updatedInvoice);

        // Mise à jour de la version initiale
        setInitialInvoice(updatedInvoice);
      }

      // Désactivation du loading
      setIsLoading(false);

    } catch (error) {

      // Gestion des erreurs
      console.error("Erreur lors de la sauvegarde de la facture:", error);
    }
  };


   // Fonction pour supprimer une facture
   const handleDelete = async () => {

    // Demande de confirmation à l'utilisateur
    const confirmed = window.confirm("Êtes-vous sûr de vouloir supprimer cette facture ?")

    if (confirmed) {
      try {

        // Suppression de la facture
        await deleteInvoice(invoice?.id as string)

        // Redirection vers la page d'accueil
        router.push("/")

      } catch (error) {

        // Gestion des erreurs
        console.error("Erreur lors de la suppression de la facture.", error);
      }
    }
  };

  // Si la facture ou les totaux sont inexistants
  if (!invoice || !totals)
    return (

      // Message affiché si la facture n'existe pas
      <div className="flex justify-center items-center h-screen w-full">
        <span className="font-bold">Facture Non Trouvée</span>
      </div>
    );

  // Rendu principal de la page
  return (

    // Wrapper général du layout
    <Wrapper>

      <div>

        {/* En-tête avec ID et contrôles */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">

          {/* Affichage de l'id de la facture */}
          <p className="badge badge-ghost badge-lg">
            <span>Facture-</span>
            {invoice?.id}
          </p>

          {/* Zone contenant les contrôles */}
          <div className="flex md:mt-0 mt-4">

            {/* Sélecteur du statut */}
            <select
              className="select select-sm select-bordered w-full"
              value={invoice?.status}
              onChange={handleStatusChange}
            >
              <option value={1}>Brouillon</option>
              <option value={2}>En attente</option>
              <option value={3}>Payée</option>
              <option value={4}>Annulée</option>
              <option value={5}>Impayée</option>
            </select>

            {/* Bouton sauvegarder */}
            <button
              className="btn btn-sm btn-info ml-4"
              disabled={sauvegarder || isLoading}
              onClick={handleSave}
            >
              {isLoading ? (

                // Spinner pendant le chargement
                <span className="loading loading-spinner text-info"></span>

              ) : (

                // Bouton sauvegarder normal
                <>
                  Sauvegarder
                  <Save className="w-4 ml-2" />
                </>
              )}
            </button>

            {/* Bouton suppression */}
            <button onClick={handleDelete} className="btn btn-sm btn-info ml-4">
              <Trash className="w-4" />
            </button>

          </div>
        </div>

        {/* Contenu principal en deux colonnes */}
        <div className="flex flex-col md:flex-row w-full">

          {/* Colonne gauche - 1/3 */}
          <div className="flex w-full md:w-1/3 flex-col">

            {/* Résumé des totaux */}
            <div className="mb-4 bg-base-200 rounded-xl p-5">

              <div className="flex justify-between items-center mb-4">

                {/* Titre */}
                <div className="badge badge-info">Résumé des Totaux</div>

                {/* Contrôle TVA */}
                <TVAControl invoice={invoice} setInvoice={setInvoice} />
              </div>

              {/* Total HT */}
              <div className="flex justify-between">
                <span>Total HT : </span>
                <span>{totals.totalHT.toFixed(2)} XFA</span>
              </div>

              {/* TVA */}
              <div className="flex justify-between">
                <span>
                  TVA ({invoice?.vatActive ? `${invoice.vatRate}%` : "0%"})
                  :{" "}
                </span>
                <span>{totals.totalVAT.toFixed(2)} XFA</span>
              </div>

              {/* Total TTC */}
              <div className="flex justify-between font-bold">
                <span>Total TTC : </span>
                <span>{totals.totalTTC.toFixed(2)} XFA</span>
              </div>
            </div>

            {/* Informations de la facture */}
            <InvoiceInfo invoice={invoice} setInvoice={setInvoice} />

          </div>

          {/* Colonne droite - 2/3 */}
          <div className="flex w-full md:w-2/3 flex-col md:ml-4">

            {/* Lignes de produits/services */}
            <InvoiceLines invoice={invoice} setInvoice={setInvoice} />

            {/* Génération du PDF */}
            <InvoicePDF invoice={invoice} totals={totals} />

          </div>
        </div>

      </div>

    </Wrapper>
  );
};

// Export du composant
export default Page;