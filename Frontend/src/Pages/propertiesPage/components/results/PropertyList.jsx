
import PropertyCard from "./PropertyCard/PropertyCard";
import Footer from "../../../../components/common/Footer";

function PropertyList({ results = [] }) {
  return (
    <div className="w-full z-1">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-5">
        {results.map((card) => (
          <PropertyCard
            key={card.id}
            {...card}
          />
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default PropertyList;
