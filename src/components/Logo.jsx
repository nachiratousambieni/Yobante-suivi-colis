// Logo YES dessiné en SVG : deux quarts de cercle bleus en haut,
// un carré jaune et un carré bordeaux en bas.
// "aria-hidden" : le logo est décoratif, le nom de l'entreprise est écrit à côté.
function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M0 20 V0 A20 20 0 0 1 20 20 Z" fill="var(--teal)" />
      <path d="M40 20 V0 A20 20 0 0 0 20 20 Z" fill="var(--teal)" />
      <rect x="0" y="20" width="20" height="20" fill="var(--gold)" />
      <rect x="20" y="20" width="20" height="20" fill="var(--brown)" />
    </svg>
  )
}

export default Logo
