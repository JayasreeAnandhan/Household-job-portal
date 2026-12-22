
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-section">
          <h2>Household Job Portal</h2>
          <p>Find the right household worker for your home.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/Workers">Find Workers</a>
          <a href="/register">Register</a>
          <a href="/login">Login</a>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: householdportal@gmail.com</p>
          <p>Location: Chennai, Tamil Nadu</p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>LinkedIn</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Household Job Portal. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
