import { STATUSES } from '../data/parcels'

function ParcelCard({ parcel }) {
  // Position du statut actuel dans la liste des étapes (0, 1 ou 2).
  // Elle sert à colorer les étapes déjà franchies sur la frise.
  const currentStep = STATUSES.findIndex((s) => s.key === parcel.status)
  const statusLabel = STATUSES[currentStep].label

  return (
    <article className="parcel-card">
      <div className="parcel-top">
        <div>
          <p className="parcel-label">Référence</p>
          <h3 className="parcel-ref">{parcel.reference}</h3>
        </div>
        {/* La classe change selon le statut : status-livre, status-transit... */}
        <span className={`status status-${parcel.status}`}>{statusLabel}</span>
      </div>

      <div className="parcel-route">
        <span>{parcel.origin}</span>
        <span className="route-line" aria-hidden="true"></span>
        <span>{parcel.destination}</span>
      </div>

      {/* Frise des étapes : une liste ordonnée, car l'ordre a un sens */}
      <ol className="steps" aria-label={`Progression : ${statusLabel}`}>
        {STATUSES.map((step, index) => (
          <li
            key={step.key}
            className={`step ${index <= currentStep ? 'is-done' : ''}`}
            aria-current={index === currentStep ? 'step' : undefined}
          >
            <span className="step-dot" aria-hidden="true"></span>
            <span className="step-label">{step.label}</span>
          </li>
        ))}
      </ol>

      <dl className="parcel-details">
        <div>
          <dt>Client</dt>
          <dd>{parcel.client}</dd>
        </div>
        <div>
          <dt>Mise à jour</dt>
          <dd>{parcel.lastUpdate}</dd>
        </div>
      </dl>
    </article>
  )
}

export default ParcelCard
