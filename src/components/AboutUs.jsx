import "./AboutUsStyles.css";

function AboutUs() {
  return (
    <div className="about-container">
      <div className="about-intro">
        <h2>Who We Are</h2>
        <p>We are a team of passionate travel enthusiasts dedicated to turning your dream vacations into unforgettable milestones.</p>
      </div>

      <div className="about-grid">
        <div className="about-card">
          <div className="icon-box">
            <i className="fa-solid fa-hourglass-start"></i>
          </div>
          <div className="card-content">
            <h3>Our History</h3>
            <p>
              Trippy is owned and managed by Trippy Inc. Pvt. Ltd., a leading brand in
              web-based travel agency technologies and tour operations. Our platforms
              focus on delivering seamless booking channels and comprehensive holiday packages.
            </p>
          </div>
        </div>

        <div className="about-card">
          <div className="icon-box">
            <i className="fa-solid fa-bullseye"></i>
          </div>
          <div className="card-content">
            <h3>Our Mission</h3>
            <p>
              Our mission is to touch the horizon where our capabilities meet the
              aspirations of our customers. We commit ourselves to providing world-class
              travel management services with high efficiency, transparency, and absolute reliability.
            </p>
          </div>
        </div>

        <div className="about-card">
          <div className="icon-box">
            <i className="fa-solid fa-eye"></i>
          </div>
          <div className="card-content">
            <h3>Our Vision</h3>
            <p>
              To cultivate a global ecosystem where wandering minds can plan, discover,
              and share unforgettable cultural journeys safely, fluidly, and effortlessly
              across borders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;