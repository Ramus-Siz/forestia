import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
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
  );
}

export function SimpleHeader() {
  return (
    <header className="sticky top-0 z-50 bg-green-600">
      <div className="container mx-auto px-6 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold flex items-center">
            <span className="text-yellow-400">ACE</span>FA
          </Link>
          <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center">
            <Image
              src="/logo.jpeg"
              alt="Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
