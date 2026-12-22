
function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About Us</h1>
        <p>Connecting Homes with Trusted Helping Hands</p>
      </section>

      <section className="about-content">
        <h2>Who We Are</h2>
        <p>
          Household Job Portal is a platform designed to connect
          families with household workers across Chennai.
          We help people find suitable workers for their daily
          household needs and help job seekers find suitable
          employment opportunities.
        </p>
      </section>

      <section className="about-boxes">

        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            Our mission is to make household job searching
            simple and accessible for everyone.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Vision</h2>
          <p>
            Our vision is to build a reliable platform where
            families and household workers can connect easily.
          </p>
        </div>

      </section>

      <section className="why-us">
        <h2>Why Choose Us?</h2>

        <div className="why-container">
          <div>Easy Worker Search</div>
          <div>Multiple Job Categories</div>
          <div>Simple Registration</div>
          <div>Easy Connection</div>
        </div>
      </section>

    </div>
  );
}

export default About;
