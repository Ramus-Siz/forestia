import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header avec fond vert clair */}
      <header className="sticky top-0 z-50 bg-green-600">
        <div className="relative">
          <div className="container mx-auto px-6 py-3">
            <div className="flex items-center justify-between">
              {/* Navigation de gauche */}
              <nav className="flex items-center space-x-6">
                <Link href="/" className="text-white hover:underline font-medium text-base">
                  Accueil
                </Link>
                <Link href="/formulaire" className="text-white hover:underline font-medium text-base">
                  Formulaire
                </Link>
                <Link href="/membres" className="text-white hover:underline font-medium text-base">
                  Membres
                </Link>
              </nav>

              {/* Navigation de droite */}
              <nav className="flex items-center space-x-6">
                <Link href="/a-propos" className="text-white hover:underline font-medium text-base">
                  À propos
                </Link>
                <Link href="/procedure" className="text-white hover:underline font-medium text-base">
                  Procédure
                </Link>
                <Link href="/contact" className="text-white hover:underline font-medium text-base">
                  Contact
                </Link>
                <Link 
                  href="/login" 
                  className="bg-white text-green-700 hover:bg-gray-100 px-4 py-1.5 rounded-sm font-medium text-base transition-colors"
                >
                  Se connecter
                </Link>
              </nav>
            </div>
          </div>
          
          {/* Conteneur du logo avec fond blanc arrondi */}
          <div className="absolute left-1/2 transform -translate-x-1/2 -bottom-6">
            <div className="bg-white rounded-b-2xl p-2 shadow-lg">
              <div className="h-20 w-20 flex items-center justify-center">
                <Link href="/" className="block h-16 w-16 rounded-full overflow-hidden">
                  <Image
                    src="/logo.jpeg"
                    alt="Logo"
                    width={100}
                    height={100}
                    className="h-full w-full object-cover"
                    priority
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Bannière principale avec image de fond */}
      <section className="relative bg-green-800 text-white h-[400px] flex items-center -mt-10 pt-10">
        {/* Image de fond */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <Image
            src="/banner.jpg"
            alt="Bannière"
            fill
            className="object-cover"
            priority
          />
        </div>
        
        {/* Contenu de la bannière */}
        <div className="container mx-auto px-6 relative z-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Devenez membres de l'<span className="text-yellow-400">ACEFA</span> en un clic
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
            Telechargez le formulaire d'adhésion, remplissez-le et rendez vous dans les bureaux de l'ACEFA
          </p>
          <button className="bg-white text-green-800 hover:bg-gray-100 font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105 shadow-xl">
            S'enregistrer maintenant
          </button>
        </div>
      </section>

      {/* Section caractéristiques */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Nos Services</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Carte 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-green-700 text-xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-green-800">Service 1</h3>
              <p className="text-gray-600">Description du premier service proposé par votre plateforme.</p>
            </div>

            {/* Carte 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-green-700 text-xl">🌳</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-green-800">Service 2</h3>
              <p className="text-gray-600">Description du deuxième service proposé par votre plateforme.</p>
            </div>

            {/* Carte 3 */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-green-700 text-xl">🌲</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-green-800">Service 3</h3>
              <p className="text-gray-600">Description du troisième service proposé par votre plateforme.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section témoignages */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Témoignages</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 italic mb-4">
                "Une plateforme exceptionnelle qui a complètement transformé notre façon de travailler."
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-200 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-semibold text-green-800">Jean Dupont</h4>
                  <p className="text-sm text-gray-600">Entrepreneur</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 italic mb-4">
                "Service client réactif et des fonctionnalités intuitives. Je recommande vivement !"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-200 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-semibold text-green-800">Marie Martin</h4>
                  <p className="text-sm text-gray-600">Chef d'entreprise</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <Image
                src="/logo.jpeg"
                alt="Logo"
                width={100}
                height={50}
                className="h-auto"
              />
            </div>
            <div className="flex space-x-6">
              <Link href="/mentions-legales" className="hover:text-green-300">Mentions légales</Link>
              <Link href="/confidentialite" className="hover:text-green-300">Confidentialité</Link>
              <Link href="/contact" className="hover:text-green-300">Contact</Link>
            </div>
          </div>
          <div className="mt-6 text-center text-sm text-green-200">
            {new Date().getFullYear()} Forestia. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
