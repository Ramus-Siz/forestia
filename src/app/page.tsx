import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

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
        <div className="container mx-auto px-6 pt-20 relative z-20 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight ">
            Devenez membres de l'<span className="text-yellow-400">ACEFA</span> en un clic
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
            Telechargez le formulaire d'adhésion, remplissez-le et rendez vous dans les bureaux de l'ACEFA
          </p>
          <button className="bg-white text-green-800 hover:bg-gray-100 font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105 shadow-xl">
            Télécharger le formulaire
          </button>
        </div>
      </section>

      {/* Section Statistiques de production */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Statistiques de Production</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">1,250</div>
              <p className="text-gray-600">Hectares exploités</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">85%</div>
              <p className="text-gray-600">Taux de reboisement</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">24/7</div>
              <p className="text-gray-600">Suivi des opérations</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
              <p className="text-gray-600">Durabilité</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Zones d'exploitation */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Zones d'Exploitation</h2>
          
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-green-800">Nos zones d'intervention</h3>
              <p className="text-gray-600 mb-6">
                Nous exploitons durablement les forêts à travers plusieurs régions, en veillant à préserver
                l'écosystème tout en répondant aux besoins en bois. Nos principales zones d'exploitation
                couvrent des forêts certifiées FSC et PEFC.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                  Forêt de la Téné (1,200 ha)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                  Domaine de N'Zianouan (850 ha)
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                  Massif d'Anguédédou (2,300 ha)
                </li>
              </ul>
            </div>
            <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">[Carte des zones d'exploitation]</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section Projets en cours */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Projets en Cours</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-green-700 text-xl">�</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-green-800">Reforestation 2025</h3>
              <p className="text-gray-600 mb-4">Programme de plantation de 50,000 arbres dans la région de Tiassalé.</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-green-600 h-2.5 rounded-full" style={{width: '65%'}}></div>
              </div>
              <p className="text-sm text-gray-500 mt-2">65% complété</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-green-700 text-xl">🌍</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-green-800">Énergie Verte</h3>
              <p className="text-gray-600 mb-4">Développement de biomasse pour une énergie renouvelable.</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-green-600 h-2.5 rounded-full" style={{width: '30%'}}></div>
              </div>
              <p className="text-sm text-gray-500 mt-2">30% complété</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-green-700 text-xl">👥</span>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-green-800">Formation des Communautés</h3>
              <p className="text-gray-600 mb-4">Programme de formation à la gestion durable des forêts.</p>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-green-600 h-2.5 rounded-full" style={{width: '80%'}}></div>
              </div>
              <p className="text-sm text-gray-500 mt-2">80% complété</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Équipements */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Nos Équipements</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-5xl mb-4">🪓</div>
              <h3 className="font-semibold text-green-800 mb-2">Abatteuses</h3>
              <p className="text-sm text-gray-600">Machines de coupe de précision</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-5xl mb-4">🚜</div>
              <h3 className="font-semibold text-green-800 mb-2">Débardeuses</h3>
              <p className="text-sm text-gray-600">Transport du bois sécurisé</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="font-semibold text-green-800 mb-2">Planteuses</h3>
              <p className="text-sm text-gray-600">Systèmes de reboisement</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center">
              <div className="text-5xl mb-4">📡</div>
              <h3 className="font-semibold text-green-800 mb-2">Technologie GPS</h3>
              <p className="text-sm text-gray-600">Suivi et gestion des opérations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Calendrier des opérations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-green-800 mb-12">Calendrier des Opérations</h2>
          
          <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-7 gap-4 text-center mb-4">
              {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(day => (
                <div key={day} className="font-semibold text-gray-700">{day}</div>
              ))}
              {Array.from({length: 4}).map((_, week) => (
                Array.from({length: 7}).map((_, day) => {
                  const date = week * 7 + day + 1;
                  const hasEvent = [2, 5, 8, 12, 15, 18, 22, 25, 28].includes(date);
                  return (
                    <div 
                      key={date} 
                      className={`p-2 h-24 border rounded ${hasEvent ? 'bg-green-50 border-green-200' : 'border-gray-100'}`}
                    >
                      <div className="text-right">{date}</div>
                      {hasEvent && (
                        <div className="mt-1 text-xs bg-green-100 text-green-800 rounded p-1 truncate">
                          {['Coupe', 'Plantation', 'Entretien'][Math.floor(Math.random() * 3)]}
                        </div>
                      )}
                    </div>
                  );
                })
              ))}
            </div>
            <div className="flex justify-center mt-6 space-x-4">
              <button className="px-4 py-2 bg-green-100 text-green-800 rounded-lg hover:bg-green-200">
                Mois précédent
              </button>
              <span className="px-4 py-2 font-medium">Février 2026</span>
              <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                Mois prochain
              </button>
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
            {new Date().getFullYear()} ACEFA. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
