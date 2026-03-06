import Image from "next/image";

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">Factures App 📄</h1>
      
      {/* Test des composants DaisyUI avec le thème fantasy */}
      <div className="flex flex-col gap-4 max-w-md">
        {/* Boutons avec différents styles */}
        <button className="btn btn-primary">Bouton Primary</button>
        <button className="btn btn-secondary">Bouton Secondary</button>
        <button className="btn btn-accent">Bouton Accent</button>
        
        {/* Carte avec le thème fantasy */}
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Carte fantasy !</h2>
            <p>Si tu vois les couleurs du thème fantasy, c'est que ça marche !</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">OK</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
};
