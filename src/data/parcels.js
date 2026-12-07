// Données fictives : aucun vrai client, aucune vraie adresse.
// Dans une vraie application, ces colis viendraient d'une API REST.

// Les trois étapes possibles d'un colis, dans l'ordre.
// "key" sert dans le code, "label" est le texte affiché à l'utilisateur.
export const STATUSES = [
  { key: 'preparation', label: 'En préparation' },
  { key: 'transit', label: 'En transit' },
  { key: 'livre', label: 'Livré' },
]

export const parcels = [
  {
    reference: 'YES2026120401',
    client: 'Awa Ndiaye',
    origin: 'Dakar',
    destination: 'Thiès',
    status: 'livre',
    lastUpdate: '05/12/2026 à 14:20',
  },
  {
    reference: 'YES2026120502',
    client: 'Moussa Diop',
    origin: 'Dakar',
    destination: 'Saint-Louis',
    status: 'transit',
    lastUpdate: '06/12/2026 à 09:45',
  },
  {
    reference: 'YES2026120603',
    client: 'Fatou Sarr',
    origin: 'Rufisque',
    destination: 'Ziguinchor',
    status: 'preparation',
    lastUpdate: '07/12/2026 à 08:10',
  },
]
