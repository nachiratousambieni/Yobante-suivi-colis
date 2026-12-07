import { STATUSES } from '../data/parcels'

// Boutons de filtre par statut. Le nombre de colis est affiché sur chaque bouton
// pour que l'utilisateur sache à l'avance ce qu'il va obtenir.
function StatusFilter({ selected, onSelect, counts }) {
  // On ajoute l'option "Tous" devant les statuts existants.
  const options = [{ key: 'tous', label: 'Tous' }, ...STATUSES]

  return (
    <div className="filters" role="group" aria-label="Filtrer par statut">
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          className={`filter-btn ${selected === option.key ? 'is-active' : ''}`}
          // aria-pressed indique aux lecteurs d'écran quel filtre est actif
          aria-pressed={selected === option.key}
          onClick={() => onSelect(option.key)}
        >
          {option.label}
          <span className="filter-count">{counts[option.key]}</span>
        </button>
      ))}
    </div>
  )
}

export default StatusFilter
