// Affiché quand aucun colis ne correspond à la recherche.
// On explique pourquoi et on propose une action pour s'en sortir.
function EmptyState({ onReset }) {
  return (
    <div className="empty-state">
      <svg className="empty-icon" viewBox="0 0 64 64" aria-hidden="true">
        <path d="M8 20 L32 8 L56 20 L56 46 L32 58 L8 46 Z" />
        <path d="M8 20 L32 32 L56 20 M32 32 L32 58" />
      </svg>
      <h3>Aucun colis trouvé</h3>
      <p>
        Vérifiez le numéro saisi (il commence par « YES ») ou changez de filtre.
      </p>
      <button type="button" className="btn-primary" onClick={onReset}>
        Réinitialiser la recherche
      </button>
    </div>
  )
}

export default EmptyState
