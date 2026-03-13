"use client"  // Directive pour indiquer que ce composant s'exécute côté client
import Link from 'next/link';
import { usePathname } from 'next/dist/client/components/navigation';
import { UserButton, useUser } from '@clerk/nextjs';
import { Layers } from 'lucide-react';
import { useEffect } from 'react';
import { checkAndAddUser } from '../actions';

// Composant de barre de navigation
const Navbar = () => {
    // Récupération du chemin actuel pour la navigation active
    const pathname = usePathname()
    // Récupération des informations de l'utilisateur connecté via Clerk
    const {user} = useUser()
    
    // Définition des liens de navigation
    const navLink = [
        {
            href: "/",
            label: "Factures",
        },
    ];

    // Effet pour vérifier/ajouter l'utilisateur dans la base de données
    // Se déclenche quand l'utilisateur se connecte
    useEffect(() => {
       if(user?.primaryEmailAddress?.emailAddress && user.fullName) {
        // Appel à l'action serveur pour créer ou mettre à jour l'utilisateur
        checkAndAddUser(user.primaryEmailAddress.emailAddress, user.fullName)
       }
    }, [user])  // Dépendance : se relance si l'utilisateur change
    
    
// Fonction utilitaire pour déterminer si un lien est actif
const authLink = (href: string) => 
    // Compare le chemin actuel avec le href (ignore les slashs finaux)
    pathname.replace(/\/$/, "") === href.replace(/\/$/, "");

// Fonction qui génère les liens de navigation dynamiquement
const renderLinks = (className: string) => 
    navLink.map(({ href, label }) => {
        return <Link href={href} key={href} className={`${className} ${authLink(href) ? "text text-info" : "text-info-content"}`}>
            {label}
        </Link>
    }
)

  return (
    // Barre de navigation principale avec bordures et padding responsive
    <div className='border-b border-base-300 px-5 md:px-[10%] py-4'>
        <div className='flex justify-between items-center'>
            {/* Partie gauche : logo et nom de l'application */}
            <div className='flex items-center'>
                <div className='bg-info-content text-info rounded-full p-2'>
                    <Layers className="w-6 h-6" />
                </div>
                    <span className='ml-3 font-bold text-2xl italic'>
                        meR<span className='text-secondary'>ciuM</span>
                    </span>                
            </div>
            
            {/* Partie droite : liens de navigation et bouton utilisateur */}
            <div className='flex space-x-4 items-center'>
                {renderLinks("btn btn-ghost")}  {/* Génération des liens */}
                <UserButton />  {/* Composant Clerk pour la gestion du profil */}
            </div>
        </div>
   </div>
  )
}
export default Navbar