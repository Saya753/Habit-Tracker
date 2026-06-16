// import { NavLink } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <NavLink to="/">Dashboard</NavLink>

//       <NavLink to="/habits">
//         Habits
//       </NavLink>

//       <NavLink to="/analytics">
//         Analytics
//       </NavLink>
//     </nav>
//   );
// }

// export default Navbar;

import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
        Dashboard
      </NavLink>

      <NavLink to="/habits" className={({ isActive }) => (isActive ? "active" : "")}>
        Habits
      </NavLink>

      <NavLink to="/analytics" className={({ isActive }) => (isActive ? "active" : "")}>
        Analytics
      </NavLink>
    </nav>
  );
}

export default Navbar;
