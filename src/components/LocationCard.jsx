// import { meterLocation } from "../data/mockData.jsx";

// export default function LocationCard() {
//   // SAFETY CHECK
//   if (!meterLocation) {
//     return <div className="card">Location data not available</div>;
//   }

//   return (
//     <div className="card">
//       <h3>Meter Location</h3>
//       <p><strong>Area:</strong> {meterLocation.area}</p>
//       <p><strong>City:</strong> {meterLocation.city}</p>
//       <p><strong>Coordinates:</strong> {meterLocation.coordinates}</p>

//       <div className="map-box">Map Preview</div>
//     </div>
//   );
// }/

// 2nd code
import { meterLocation } from "../data/mockData";

export default function LocationCard() {
  return (
    <div className="card">
      <h3>Meter Location</h3>

      <p><b>Area:</b> {meterLocation.area}</p>
      <p><b>City:</b> {meterLocation.city}</p>
      <p><b>Coordinates:</b> {meterLocation.coordinates}</p>

      <div className="map-box">Map Preview</div>
    </div>
  );
}

