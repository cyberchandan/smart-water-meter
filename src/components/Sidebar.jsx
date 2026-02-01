// export default function Sidebar({ activePage, setActivePage, onLogout }) {
//   const menu = [
//     "Dashboard",
//     "Profile",
//     "Water Usage",
//     "Bills & Payments",
//     "Report Issue",
//   ];

//   return (
//     <div className="sidebar">
//       <h2 className="sidebar-title">Smart Meter</h2>

//       <div className="menu">
//         {menu.map((item) => (
//           <div
//             key={item}
//             className={`menu-item ${
//               activePage === item ? "active" : ""
//             }`}
//             onClick={() => setActivePage(item)}
//           >
//             {item}
//           </div>
//         ))}
//       </div>

//       {/* 🔒 LOGOUT — fixed bottom */}
//       <div className="logout" onClick={onLogout}>
//         Sign Out
//       </div>
//     </div>
//   );
// }
import {
  MdDashboard,
  MdPerson,
  MdWaterDrop,
  MdPayment,
  MdReportProblem,
} from "react-icons/md";

export default function Sidebar({ activePage, setActivePage, onLogout }) {
  const menu = [
    "Dashboard",
    "Profile",
    "Water Usage",
    "Bills & Payments",
    "Report Issue",
  ];

  const menuIcons = {
    Dashboard: <MdDashboard className="menu-icon" />,
    Profile: <MdPerson className="menu-icon" />,
    "Water Usage": <MdWaterDrop className="menu-icon" />,
    "Bills & Payments": <MdPayment className="menu-icon" />,
    "Report Issue": <MdReportProblem className="menu-icon" />,
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Smart Meter</h2>

      <div className="menu">
        {menu.map((item) => (
          <div
            key={item}
            className={`menu-item ${activePage === item ? "active" : ""}`}
            onClick={() => setActivePage(item)}
          >
            {menuIcons[item]}
            <span>{item}</span>
          </div>
        ))}
      </div>

      <div className="logout" onClick={onLogout}>
        Sign Out
      </div>
    </div>
  );
}
