import { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import StatusFilter from './components/StatusFilter'
import ParcelCard from './components/ParcelCard'
import EmptyState from './components/EmptyState'
import { parcels, STATUSES } from './data/parcels'
import { filterParcels } from './utils/filterParcels'
import './App.css'

function App() {
  // Deux états seulement : le texte recherché et le statut choisi.
  // Tout le reste (liste filtrée, compteurs) est calculé à partir d'eux.
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('tous')

  const visibleParcels = filterParcels(parcels, searchTerm, selectedStatus)

  // Compteurs des boutons de filtre : ils tiennent compte du texte recherché,
  // pour que "En transit (0)" indique tout de suite qu'il n'y a rien à voir.
  const counts = { tous: filterParcels(parcels, searchTerm, 'tous').length }
  STATUSES.forEach((status) => {
    counts[status.key] = filterParcels(parcels, searchTerm, status.key).length
  })

  function resetFilters() {
    setSearchTerm('')
    setSelectedStatus('tous')
  }

  return (
    <div className="page">
      <Header />

      <main>
        <section className="hero">
          <div className="container">
            <h1 className="hero-title">Suivez vos colis en temps réel</h1>
            <p className="hero-text">
              Retrouvez l’état de chaque expédition et organisez vos livraisons.
            </p>
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
          </div>
        </section>

        <section className="container results" aria-labelledby="results-title">
          {/* Barre d'outils : titre, compteur et filtres regroupés dans une carte */}
          <div className="toolbar">
            <div className="results-header">
              <h2 id="results-title">Mes colis</h2>
              {/* aria-live : le lecteur d'écran annonce le nouveau nombre de résultats */}
              <p className="results-count" aria-live="polite">
                {visibleParcels.length} colis affiché(s) sur {parcels.length}
              </p>
            </div>

            <StatusFilter
              selected={selectedStatus}
              onSelect={setSelectedStatus}
              counts={counts}
            />
          </div>

          {visibleParcels.length > 0 ? (
            <div className="parcel-grid">
              {visibleParcels.map((parcel) => (
                <ParcelCard key={parcel.reference} parcel={parcel} />
              ))}
            </div>
          ) : (
            <EmptyState onReset={resetFilters} />
          )}
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Yobante Express – Démo de suivi de colis (données fictives)</p>
      </footer>
    </div>
  )
}

export default App
