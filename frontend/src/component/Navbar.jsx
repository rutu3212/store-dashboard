// import { NavLink, useNavigate,  } from "react-router-dom";

// export default function Navbar() {
//   const navigate = useNavigate();

//   const logout = () => {
//     localStorage.removeItem("token"); // optional but correct
//     navigate("/");
//   };

//   return (
//     <div className="flex justify-between items-center bg-white shadow px-6 py-3">
      
//       {/* LEFT MENU */}
//       <div className="flex gap-4 items-center">
        
//         <NavLink to="/home" className="hover:text-blue-600">
//           Home
//         </NavLink>

//         <NavLink to="/account" className="hover:text-blue-600">
//           Account
//         </NavLink>

//         <NavLink to="/contact" className="hover:text-blue-600">
//           Contact
//         </NavLink>

//         {/* ✅ ADD STORES HERE */}
//         <NavLink to="/stores" className="hover:text-blue-600">
//           🏬 Stores
//         </NavLink>

//       </div>

//       {/* LOGOUT BUTTON */}
//       <button
//         onClick={logout}
//         className="bg-red-500 text-white px-3 py-1 rounded"
//       >
//         Logout
//       </button>
//     </div>
//   );
// }

import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user"); // ✅ IMPORTANT FIX
    navigate("/");
  };

  return (
    <div className="flex justify-between items-center bg-white shadow px-6 py-3">
      
      {/* LEFT MENU */}
      <div className="flex gap-4 items-center">
        
        <NavLink to="/home" className="hover:text-blue-600">
          Home
        </NavLink>

        <NavLink to="/account" className="hover:text-blue-600">
          Account
        </NavLink>

        <NavLink to="/contact" className="hover:text-blue-600">
          Contact
        </NavLink>

        <NavLink to="/stores" className="hover:text-blue-600">
          🏬 Stores
        </NavLink>

      </div>

      {/* LOGOUT BUTTON */}
      <button
        onClick={logout}
        className="bg-red-500 text-white px-3 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}