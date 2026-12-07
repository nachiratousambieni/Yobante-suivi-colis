// Composant "contrôlé" : il n'a pas d'état propre.
// La valeur vient du parent (App) et chaque frappe lui est renvoyée via onChange.
function SearchBar({ value, onChange }) {
  return (
    <div className="search">
      <label htmlFor="search-input" className="search-label">
        Numéro de colis, client ou destination
      </label>

      <div className="search-field">
        {/* Icône loupe, purement décorative */}
        <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" />
        </svg>

        <input
          id="search-input"
          type="search"
          placeholder="ex. YES2026120502"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete="off"
        />

        {/* Bouton pour vider le champ, visible seulement s'il y a du texte */}
        {value && (
          <button
            type="button"
            className="search-clear"
            onClick={() => onChange('')}
            aria-label="Effacer la recherche"
          >
            ×
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar
