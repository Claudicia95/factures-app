"use server"

// Import du client Prisma pour communiquer avec la base de données
import prisma from "@/lib/prisma";

// Import du type Invoice
import { Invoice } from "@/type";

// Module Node permettant de générer des bytes aléatoires
import { randomBytes } from "crypto";


// Fonction permettant de vérifier si un utilisateur existe déjà
// et de l'ajouter s'il n'existe pas
export async function checkAndAddUser(email: string, name: string) {

    // Si aucun email n'est fourni on quitte
    if (!email) return;

    try {

        // Recherche d'un utilisateur avec cet email
        const existingUser = await prisma.user.findUnique({
            where: {
                email: email
            }
        })

        // Si l'utilisateur n'existe pas et que le nom est fourni
        if (!existingUser && name) {

            // Création du nouvel utilisateur
            await prisma.user.create({
                data: {
                    email,
                    name
                }
            })
        }

    } catch (error) {

        // Gestion des erreurs
        console.error(error)
    }
}


// Fonction générant un ID unique pour une facture
const generateUniqueId = async () => {

    let uniqueId;
    let isUnique = false;

    // Boucle tant qu'un id unique n'est pas trouvé
    while (!isUnique) {

        // Génération d'un id aléatoire
        uniqueId = randomBytes(3).toString('hex')

        // Vérification si cet id existe déjà en base
        const existingInvoice = await prisma.invoice.findUnique({
            where: {
                id: uniqueId
            }
        })

        // Si aucune facture n'a cet id alors il est unique
        if (!existingInvoice) {
            isUnique = true;
        }
    }

    return uniqueId
}


// Fonction permettant de créer une facture vide
export async function createEmptyInvoice(email: string, name: string) {

    try {

        // Recherche de l'utilisateur
        const user = await prisma.user.findUnique({
            where: {
                email: email
            }
        })

        // Génération d'un id unique pour la facture
        const invoiceId = await generateUniqueId()

        // Si l'utilisateur existe
        if (user) {

            // Création d'une nouvelle facture
            await prisma.invoice.create({
                data: {
                    id: invoiceId,
                    name: name,
                    userId: user.id,
                    issuerName: "",
                    issuerAddress: "",
                    clientName: "",
                    clientAddress: "",
                    invoiceDate: "",
                    dueDate: "",
                    vatActive: false,
                    vatRate: 20,
                }
            })
        }

    } catch (error) {

        console.error(error)
    }
}


// Fonction pour récupérer toutes les factures d'un utilisateur
export async function getInvoicesByEmail(email: string) {

    if (!email) return;

    try {

        // Recherche de l'utilisateur avec ses factures
        const user = await prisma.user.findUnique({
            where: {
                email: email
            },
            include: {
                invoices: {
                    include: {
                        lines: true,
                    }
                }
            }
        })

        // Statuts possibles :
        // 1: Brouillon
        // 2: En attente
        // 3: Payée
        // 4: Annulée
        // 5: Impayé

        if (user) {

            const today = new Date()

            // Vérifie si certaines factures sont dépassées
            const updatedInvoices = await Promise.all(
                user.invoices.map(async (invoice) => {

                    const dueDate = new Date(invoice.dueDate)

                    if (
                        dueDate < today &&
                        invoice.status == 2
                    ) {

                        // Mise à jour automatique en statut "Impayée"
                        const updatedInvoice = await prisma.invoice.update({
                            where: { id: invoice.id },
                            data: { status: 5 },
                            include: { lines: true }
                        })

                        return updatedInvoice
                    }

                    return invoice
                })
            )

            return updatedInvoices
        }

    } catch (error) {

        console.error(error)
    }
}


// Fonction pour récupérer une facture par son ID
export async function getInvoiceById(invoiceId: string) {

    try {

        const invoice = await prisma.invoice.findUnique({
            where: { id: invoiceId },
            include: {
                lines: true
            }
        })

        // Si la facture n'existe pas
        if (!invoice) {
            throw new Error("Facture non trouvée.");
        }

        return invoice

    } catch (error) {

        console.error(error)
    }
}


// Fonction permettant de mettre à jour une facture
export async function updateInvoice(invoice: Invoice) {

    try {

        // Recherche de la facture existante
        const existingInvoice = await prisma.invoice.findUnique({
            where: { id: invoice.id },
            include: {
                lines: true
            }
        })

        if (!existingInvoice) {
            throw new Error(`Facture avec l'ID ${invoice.id} introuvable.`);
        }

        // Mise à jour des informations principales
        await prisma.invoice.update({
            where: { id: invoice.id },
            data: {
                issuerName: invoice.issuerName,
                issuerAddress: invoice.issuerAddress,
                clientName: invoice.clientName,
                clientAddress: invoice.clientAddress,
                invoiceDate: invoice.invoiceDate,
                dueDate: invoice.dueDate,
                vatActive: invoice.vatActive,
                vatRate: invoice.vatRate,
                status: invoice.status,
            },
        })

        const existingLines = existingInvoice.lines
        const receivedLines = invoice.lines

        // Déterminer les lignes supprimées
        const linesToDelete = existingLines.filter(
            (existingLine) => !receivedLines.some((line) => line.id === existingLine.id)
        )

        if (linesToDelete.length > 0) {

            // Suppression des lignes supprimées
            await prisma.invoiceLine.deleteMany({
                where: {
                    id: { in: linesToDelete.map((line) => line.id) }
                }
            })
        }

        // Mise à jour ou création des lignes
        for (const line of receivedLines) {

            const existingLine = existingLines.find((l) => l.id == line.id)

            if (existingLine) {

                const hasChanged =
                    line.description !== existingLine.description ||
                    line.quantity !== existingLine.quantity ||
                    line.unitPrice !== existingLine.unitPrice;

                if (hasChanged) {

                    // Mise à jour de la ligne
                    await prisma.invoiceLine.update({
                        where: { id: line.id },
                        data: {
                            description: line.description,
                            quantity: line.quantity,
                            unitPrice: line.unitPrice,
                        }
                    })
                }

            } else {

                // Création d'une nouvelle ligne
                await prisma.invoiceLine.create({
                    data: {
                        description: line.description,
                        quantity: line.quantity,
                        unitPrice: line.unitPrice,
                        invoiceId: invoice.id
                    }
                })
            }
        }

    } catch (error) {

        console.error(error)
    }
}


// Fonction permettant de supprimer une facture
export async function deleteInvoice(invoiceId: string) {

    try {

        // Suppression de la facture
        const deletedInvoice = await prisma.invoice.delete({
            where: { id: invoiceId }
        })

        if (!deletedInvoice) {
            throw new Error("Erreur lors de la suppression de la facture.");
        }

    } catch (error) {

        console.error(error)
    }
}