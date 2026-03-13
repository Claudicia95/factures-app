import React from 'react'
import Navbar from './Navbar'

// Définition du type des propriétés attendues par le composant Wrapper
type WrappersProps = {
  children: React.ReactNode  // Représente les composants enfants qui seront "enveloppés"
}

// Composant Wrapper qui sert de mise en page globale
// Il enveloppe le contenu de la page avec une barre de navigation et des marges cohérentes
const Wrapper = ({ children }: WrappersProps) => {
  return (
    <div>
        {/* Barre de navigation affichée sur toutes les pages */}
        <Navbar/>
        
        {/* Conteneur principal avec des marges responsives */}
        {/* px-5 pour mobile, md:px-[10%] pour les écrans moyens et plus (10% de marge de chaque côté) */}
        <div className='px-5 md:px-[10%] mt-8 mb-10'>
          {children}  {/* Rendu du contenu spécifique à chaque page */}
        </div>
    </div>
  )
}

export default Wrapper