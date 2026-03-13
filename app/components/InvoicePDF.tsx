// Importation des types Invoice et Totals définis dans le projet
import { Invoice, Totals } from "@/type";

// Importation de React et de certains hooks (useRef pour accéder au DOM)
import React, {useRef } from "react";

// Importation des icônes utilisées dans l'interface
import { ArrowDownFromLine, Layers } from "lucide-react";

// Bibliothèque permettant de convertir un élément HTML en canvas
import html2canvas from "html2canvas-pro";

// Bibliothèque permettant de générer un fichier PDF
import jsPDF from "jspdf";

// Bibliothèque pour afficher une animation de confettis
import confetti from "canvas-confetti";

// Définition des propriétés attendues par le composant
interface InvoicePDFProps {
  // Objet facture
  invoice: Invoice;

  // Totaux calculés de la facture
  totals: Totals;
}

// Fonction pour formater une date au format français
function formatDate(dateString: string): string {

  // Conversion de la chaîne en objet Date
  const date = new Date(dateString);

  // Options de formatage de la date
  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };

  // Retour de la date formatée en français
  return date.toLocaleDateString("fr-FR", options);
}

// Composant principal pour afficher et télécharger la facture en PDF
const InvoicePDF: React.FC<InvoicePDFProps> = ({ invoice, totals }) => {

    // Référence vers l'élément HTML qui sera converti en PDF
    const factureRef = useRef<HTMLDivElement>(null)

    // Fonction qui gère le téléchargement du PDF
    const handleDownloadPdf = async () => {

        // Récupération de l'élément HTML référencé
        const element = factureRef.current

        // Vérification que l'élément existe
        if (element){
            try{

                // Conversion de l'élément HTML en canvas
                const canvas = await html2canvas(element, {scale:3 , useCORS:true })

                // Conversion du canvas en image PNG
                const imgData = canvas.toDataURL('image/png')

                // Création d'un nouveau document PDF
                const pdf = new jsPDF ({
                    orientation:"portrait", // orientation verticale
                    unit:"mm",              // unité utilisée
                    format: "A4"            // format du papier
                })

                // Largeur du PDF
                const pdfWidth = pdf.internal.pageSize.getWidth();

                // Calcul de la hauteur proportionnelle pour garder le bon ratio
                const pdfHeigh = (canvas.height * pdfWidth)/ canvas.width

                // Ajout de l'image générée dans le PDF
                pdf.addImage(imgData,'PNG' , 0 , 0, pdfWidth, pdfHeigh)

                // Téléchargement du fichier PDF
                pdf.save(`facture-${invoice.name}.pdf`)

                // Animation de confettis après téléchargement
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 },
                    zIndex: 9999
                })

            } catch(error){

                // Gestion des erreurs lors de la génération du PDF
                console.error('Erreur lors de la génération du PDF', error);
            }
        }
    }

  return (

    // Conteneur principal (visible seulement sur écran large)
    <div className="mt-4 hidden lg:block">

      {/* Cadre contenant la facture */}
      <div className="border-base-300 border border-dashed rounded-xl p-5">

        {/* Bouton pour télécharger le PDF */}
        <button 
            onClick={handleDownloadPdf} 
            className="btn btn-sm btn-info mb-4">
            Facture PDF
            <ArrowDownFromLine className="w-4 ml-2" />
        </button>

        {/* Zone qui sera convertie en PDF */}
        <div className="p-8" ref={factureRef}>

          {/* En-tête de la facture */}
          <div className="flex justify-between items-center text-sm">

            {/* Logo et titre */}
            <div className="flex flex-col">
              <div>
                <div className="flex items-center">

                  {/* Icône logo */}
                  <div className="bg-info-content text-info rounded-full p-2">
                    <Layers className="w-6 h-6" />
                  </div>

                  {/* Nom de l'entreprise */}
                  <span className="ml-3 font-bold text-2xl italic">
                    meR<span className="text-secondary">ciuM</span>
                  </span>

                </div>
              </div>

              {/* Titre facture */}
              <h1 className="text-7xl font-bold uppercase">Facture</h1>
            </div>

            {/* Informations facture */}
            <div className="text-right uppercase">

              {/* Numéro de facture */}
              <p className="badge badge-ghost">Facture N {invoice.id}</p>

              {/* Date de facture */}
              <p className="my-2">
                <strong>Date: </strong>
                {formatDate(invoice.invoiceDate)}
              </p>

              {/* Date d'échéance */}
              <p className="my-2">
                <strong>Date d'échéance: </strong>
                {formatDate(invoice.dueDate)}
              </p>

            </div>
          </div>

          {/* Informations émetteur et client */}
          <div className="my-6 flex justify-between">

            {/* Emetteur */}
            <div>
              <p className="badge badge-ghost mb-2">Emetteur</p>
              <p className="text-sm font-bold italic">{invoice.issuerName}</p>
              <p className="text-sm font-gray-500 w-52 wrap-break-word">
                {invoice.issuerAddress}
              </p>
            </div>

            {/* Client */}
            <div className="text-right">
              <p className="badge badge-ghost mb-2">Client</p>
              <p className="text-sm font-bold italic">{invoice.clientName}</p>
              <p className="text-sm font-gray-500 w-52 wrap-break-word">
                {invoice.clientAddress}
              </p>
            </div>

          </div>

          {/* Tableau des produits/services */}
          <div className="overflow-x-auto">
            <table className="table table-zebra">

              {/* En-tête du tableau */}
              <thead>
                <tr>
                  <th></th>
                  <th>Description</th>
                  <th>Quantité</th>
                  <th>Prix Unitaire</th>
                  <th>Total</th>
                </tr>
              </thead>

              {/* Corps du tableau */}
              <tbody>

                {/* Parcours des lignes de facture */}
                {invoice.lines.map((line, index) => (
                  <tr key={index + 1}>

                    {/* Numéro de ligne */}
                    <td>{index + 1}</td>

                    {/* Description */}
                    <td>{line.description} </td>

                    {/* Quantité */}
                    <td>{line.quantity} </td>

                    {/* Prix unitaire */}
                    <td>
                      {line.unitPrice.toFixed(2)} <strong>XFA</strong>
                    </td>

                    {/* Total de la ligne */}
                    <td>
                      {(line.quantity * line.unitPrice).toFixed(2)}{" "}
                      <strong>XFA</strong>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>

          {/* Totaux de la facture */}
          <div className="mt-6 space-y-2 text-md">

            {/* Total hors taxe */}
            <div className="flex justify-between">
              <div className="font-bold">Total HT</div>
              <div>{totals.totalHT.toFixed(2)} <strong>XFA</strong></div>
            </div>

            {/* TVA (affichée seulement si activée) */}
            {invoice.vatActive && (
              <div className="flex justify-between">
                <div className="font-bold">TVA {invoice.vatRate} %</div>
                <div>{totals.totalVAT.toFixed(2)} <strong>XFA</strong></div>
              </div>
            )}

            {/* Total TTC */}
            <div className="flex justify-between">
              <div className="font-bold">Total TTC</div>
              <div className="badge badge-info">
                {totals.totalTTC.toFixed(2)} <strong>XFA</strong>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

// Export du composant
export default InvoicePDF;