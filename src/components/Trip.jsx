import TripData from "./TripData";
import "./TripStyles.css";

function Trip() {
  return (
    <div className="trip">
      <h1>Recent Trips</h1>
      <p>Discover unique destinations using our hand-picked packages.</p>

      <div className="tripcard">
        <TripData
          image="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=500"
          heading="Trip in France"
          text="France comprises medieval cities, alpine villages and Mediterranean beaches. Paris, its capital, is famed for its fashion houses, classical art museums including the Louvre and monuments like the Eiffel Tower."
        />

        <TripData
            image="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600"
            heading="Trip in Japan"
            text="Japan is an island country in East Asia. It is situated in the northwest Pacific Ocean and is bordered on the west by the Sea of Japan, while extending from the Sea of Okhotsk in the north to the East China Sea."
        />

        <TripData
          image="https://images.unsplash.com/photo-1565881606991-789a8dff9dbb?q=80&w=500"
          heading="Trip in Indonesia"
          text="Indonesia, officially the Republic of Indonesia, is a country in Southeast Asia and Oceania between the Indian and Pacific oceans. It consists of over seventeen thousand islands, including Sumatra, Java, and Sulawesi."
        />
      </div>
    </div>
  );
}

export default Trip;