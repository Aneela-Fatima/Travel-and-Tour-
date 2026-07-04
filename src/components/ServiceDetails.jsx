import "./ServiceDetailsStyles.css";

function ServiceDetails() {
  return (
    <div className="s-details-container">
      <h2>Why Choose Our Services?</h2>
      <p className="s-subtitle">We provide high-end, end-to-end luxury solutions for all travel requirements.</p>
      
      <div className="s-grid">
        <div className="s-box">
          <i className="fa-solid fa-route"></i>
          <h3>Custom Itineraries</h3>
          <p>Personalized route structures customized to suit your absolute timing and adventure desires.</p>
        </div>

        <div className="s-box">
          <i className="fa-solid fa-hotel"></i>
          <h3>Luxury Lodging</h3>
          <p>Hand-picked, highly-rated resort and stay partnerships ensuring maximum comfort safety.</p>
        </div>

        <div className="s-box">
          <i className="fa-solid fa-plane-departure"></i>
          <h3>Flight Booking</h3>
          <p>Seamless international and domestic air ticket ticketing with instantaneous seat confirmations.</p>
        </div>

        <div className="s-box">
          <i className="fa-solid fa-headset"></i>
          <h3>24/7 Concierge</h3>
          <p>Dedicated real-time trip assistance pipelines operational anytime throughout your voyages.</p>
        </div>
      </div>
    </div>
  );
}

export default ServiceDetails;