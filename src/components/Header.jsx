import { Link } from 'react-router-dom';
function Header() {
  return (
    <header className="header">

      <div className="logo-section">
        <img src="/project.png" alt="Logo" />
        <h2>Household Job Portal</h2>
      </div>

      <nav>
      <Link to="/">Home</Link>
      <a href="#workers">Find workers</a>
      <Link to="/register">Register</Link>
      <Link to="/login">Login</Link>
      </nav>

    </header>
  );
}

export default Header;