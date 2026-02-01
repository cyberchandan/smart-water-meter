// import {
//   LineChart,
//   Line,
//   ResponsiveContainer,
// } from "recharts";

// const data = [
//   { value: 6.8 },
//   { value: 7.0 },
//   { value: 7.1 },
//   { value: 7.2 },
// ];

// export default function WaterQuality() {
//   return (
//     <div className="card">
//       <h3>Water Quality</h3>

//       <ResponsiveContainer width="100%" height={120}>
//         <LineChart data={data}>
//           <Line
//             type="monotone"
//             dataKey="value"
//             stroke="#27ae60"
//             strokeWidth={3}
//             dot={false}
//           />
//         </LineChart>
//       </ResponsiveContainer>

//       <p>pH Level: <b>7.2</b></p>
//       <p>Turbidity: <b>Low</b></p>
//       <p>TDS: <b>180 ppm</b></p>
//     </div>
//   );
// }
// 2nd code
// import { waterQuality } from "../data/mockData";

// export default function WaterQuality() {
//   return (
//     <div className="card">
//       <h3>Water Quality</h3>

//       <div className="quality-row">
//         <span>pH Level</span>
//         <b>{waterQuality.ph}</b>
//       </div>

//       <div className="quality-row">
//         <span>Turbidity</span>
//         <b>{waterQuality.turbidity}</b>
//       </div>

//       <div className="quality-row">
//         <span>TDS</span>
//         <b>{waterQuality.tds}</b>
//       </div>
//     </div>
//   );
// }


import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { waterQuality } from "../data/mockData";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip
);

export default function WaterQualityChart() {
  const data = {
    labels: ["pH"],
    datasets: [
      {
        label: "pH Level",
        data: [waterQuality.ph],
        borderColor: "#22c55e",
        backgroundColor: "#22c55e",
        pointRadius: 6,
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        min: 0,
        max: 14,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <div className="card">
      <h3>Water Quality</h3>

      <Line data={data} options={options} />

      <div className="quality-info">
        <p><b>pH Level:</b> {waterQuality.ph}</p>
        <p><b>Turbidity:</b> {waterQuality.turbidity}</p>
        <p><b>TDS:</b> {waterQuality.tds}</p>
      </div>
    </div>
  );
}
