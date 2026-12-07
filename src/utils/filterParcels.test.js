import { describe, it, expect } from 'vitest'
import { filterParcels } from './filterParcels'
import { parcels } from '../data/parcels'

describe('filterParcels', () => {
  it('renvoie les 3 colis quand rien n’est filtré', () => {
    expect(filterParcels(parcels, '', 'tous')).toHaveLength(3)
  })

  it('trouve un colis par sa référence, sans tenir compte des majuscules', () => {
    const result = filterParcels(parcels, 'yes2026120502', 'tous')
    expect(result).toHaveLength(1)
    expect(result[0].client).toBe('Moussa Diop')
  })

  it('trouve un colis par sa destination', () => {
    expect(filterParcels(parcels, 'thiès', 'tous')[0].reference).toBe('YES2026120401')
  })

  it('ignore les espaces avant et après le texte', () => {
    expect(filterParcels(parcels, '  Fatou  ', 'tous')).toHaveLength(1)
  })

  it('filtre par statut', () => {
    const result = filterParcels(parcels, '', 'livre')
    expect(result).toHaveLength(1)
    expect(result[0].status).toBe('livre')
  })

  it('combine la recherche et le statut', () => {
    // Moussa existe, mais son colis n'est pas livré : aucun résultat attendu.
    expect(filterParcels(parcels, 'Moussa', 'livre')).toHaveLength(0)
  })

  it('renvoie une liste vide pour une référence inconnue (état vide)', () => {
    expect(filterParcels(parcels, 'YES0000000000', 'tous')).toEqual([])
  })
})
