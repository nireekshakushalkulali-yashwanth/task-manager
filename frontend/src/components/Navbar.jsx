import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg app-navbar shadow-sm">
      <div className="container">
        <span className="navbar-brand app-brand">
          <span className="app-brand-badge" aria-hidden="true">✓</span>
          <span>Task Management System</span>
        </span>
        <span className="app-tagline d-none d-sm-inline">
          Simple Full-Stack Dashboard
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
