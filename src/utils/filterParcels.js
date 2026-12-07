// Fonction "pure" : elle reçoit des données et renvoie un résultat,
// sans toucher à l'affichage. C'est ce qui la rend facile à tester.
//
// - searchTerm : le texte tapé dans la barre de recherche
// - statusKey  : 'tous' ou une clé de statut ('livre', 'transit', ...)
export function filterParcels(parcels, searchTerm, statusKey) {
  // On ignore les espaces et les majuscules pour comparer plus facilement.
  const term = searchTerm.trim().toLowerCase()

  return parcels.filter((parcel) => {
    const matchesStatus = statusKey === 'tous' || parcel.status === statusKey

    // On cherche dans la référence, le nom du client et la destination.
    const matchesSearch =
      term === '' ||
      parcel.reference.toLowerCase().includes(term) ||
      parcel.client.toLowerCase().includes(term) ||
      parcel.destination.toLowerCase().includes(term)

    return matchesStatus && matchesSearch
  })
}
