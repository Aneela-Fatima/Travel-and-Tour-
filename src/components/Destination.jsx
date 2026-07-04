import DestinationData from "./DestinationData";
import "./DestinationStyles.css";

const Destination = () => {
  return (
    <div className="destination">
      <h1>Popular Destinations</h1>
      <p>Tours give you the opportunity to see a lot, all within a time frame.</p>

      {/* Destination Row 1: Normal Row Layout (Text Left, Image Right) */}
      <DestinationData
        className="first-des"
        heading="Volcano Taal, Batangas"
        text="One of the most iconic landscapes in the Philippines, the Taal Volcano offers a breathtaking view from the ridge of Tagaytay. The tiny volcano sits snugly inside a crater lake, producing a surreal island-within-a-lake-within-an-island layout. Hiking up to the crater rim rewards explorers with stunning thermal steam views and rich, volcanic geographical backdrops that are absolutely unforgettable."
        img1="https://images.unsplash.com/photo-1542856391-010fb87dcfed?q=80&w=600"
        img2="https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?q=80&w=600"
      />

      {/* Destination Row 2: Inverted Layout (Text Right, Image Left) */}
      <DestinationData
        className="first-des-reverse"
        heading="Mt. Daguldul, Batangas"
        text="For those seeking an active outdoor challenge closer to sea level, Mt. Daguldul delivers a fantastic trail run through lush forests, local farmsteads, and refreshing mountain streams. The hike culminates in a rolling meadow summit that offers panoramic views of the ocean waters below, making it the perfect destination to experience the transition from mountain to coast."
        img1="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=600"
        img2="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=600"
      />
    </div>
  );
};

export default Destination;