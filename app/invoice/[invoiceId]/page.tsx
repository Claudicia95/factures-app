"use client";

import { deleteInvoice, getInvoiceById, updateInvoice } from "@/app/actions";
import InvoiceInfo from "@/app/components/InvoiceInfo";
import InvoiceLines from "@/app/components/InvoiceLines";
import TVAControl from "@/app/components/TVAControl";
import Wrapper from "@/app/components/Wrapper";
import { Invoice, Totals } from "@/type";
import { Save, Trash } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const Page = ({ params }: { params: Promise<{ invoiceId: string }> }) => {
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [initialInvoice, setInitialInvoice] = useState<Invoice | null>(null);
  const [totals, setTotals] = useState<Totals | null>(null);
  const [sauvegarder, setSauvegarder] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchInvoice = async () => {
    try {
      const { invoiceId } = await params;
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
    fetchInvoice();
  }, []);

  useEffect(() => {
    if (!invoice) return;
    const ht = invoice.lines.reduce(
      (acc, { quantity, unitPrice }) => acc + quantity * unitPrice,
      0,
    );
    const tva = invoice.vatActive ? ht * (invoice.vatRate / 100) : 0;
    setTotals({ totalHT: ht, totalVAT: tva, totalTTC: ht + tva });
  }, [invoice]);

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newStatus = parseInt(e.target.value);
    if (invoice) {
      const updatedInvoice = { ...invoice, status: newStatus };
      setInvoice(updatedInvoice);
    }
  };

  useEffect(() => {
    setSauvegarder(JSON.stringify(invoice) === JSON.stringify(initialInvoice));
  }, [invoice, initialInvoice]);

  const handleSave = async () => {
    if (!invoice) return;
    setIsLoading(true);
    try {
      await updateInvoice(invoice);
      const updatedInvoice = await getInvoiceById(invoice.id);
      if (updatedInvoice) {
        setInvoice(updatedInvoice);
        setInitialInvoice(updatedInvoice);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Erreur lors de la sauvegarde de la facture:", error);
    }
  };


   const handleDelete = async () => {
    const confirmed = window.confirm("Êtes-vous sûr de vouloir supprimer cette facture ?")

    if (confirmed) {
      try {
        await deleteInvoice(invoice?.id as string)
        router.push("/")
      } catch (error) {
        console.error("Erreur lors de la suppression de la facture.", error);
      }
    }
  };

  if (!invoice || !totals)
    return (
      <div className="flex justify-center items-center h-screen w-full">
        <span className="font-bold">Facture Non Trouvée</span>
      </div>
    );

  return (
    <Wrapper>
      <div>
        {/* En-tête avec ID et contrôles */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
          <p className="badge badge-ghost badge-lg">
            <span>Facture-</span>
            {invoice?.id}
          </p>
          <div className="flex md:mt-0 mt-4">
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

            <button
              className="btn btn-sm btn-info ml-4"
              disabled={sauvegarder || isLoading}
              onClick={handleSave}
            >
              {isLoading ? (
                <span className="loading loading-spinner text-info"></span>
              ) : (
                <>
                  Sauvegarder
                  <Save className="w-4 ml-2" />
                </>
              )}
            </button>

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
                <div className="badge badge-info">Résumé des Totaux</div>
                <TVAControl invoice={invoice} setInvoice={setInvoice} />
              </div>

              <div className="flex justify-between">
                <span>Total HT : </span>
                <span>{totals.totalHT.toFixed(2)} XFA</span>
              </div>

              <div className="flex justify-between">
                <span>
                  TVA ({invoice?.vatActive ? `${invoice.vatRate}%` : "0%"})
                  :{" "}
                </span>
                <span>{totals.totalVAT.toFixed(2)} XFA</span>
              </div>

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
            <InvoiceLines invoice={invoice} setInvoice={setInvoice} />
            
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default Page;
