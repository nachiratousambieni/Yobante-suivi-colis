import Logo from './Logo'

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <Logo />
          <div>
            <p className="brand-name">YES!</p>
            <p className="brand-subtitle">Yobante Express</p>
          </div>
        </div>
        <span className="header-badge">Espace marchand</span>
      </div>
    </header>
  )
}

export default Header
