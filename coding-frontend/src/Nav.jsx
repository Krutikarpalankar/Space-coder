
// import React from 'react';
// import { Link } from 'react-router-dom';

// const Nav = () => {
//   return (
//     <nav
//       className="navbar navbar-expand-lg"
//       style={{
//         backgroundColor: "#124E66",
//         width: "100%",
//         minHeight: "80px"
//       }}
//     >
//       <div className="container-fluid">

//         <Link
//           className="navbar-brand"
//           to="/"
//           style={{ color: "white" }}
//         >
//           SpaceCoder
//         </Link>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-bs-toggle="collapse"
//           data-bs-target="#navbarNav"
//           aria-controls="navbarNav"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarNav">

//           <ul className="navbar-nav ms-auto">

//             <li className="nav-item">
//               <Link className="nav-link text-white" to="/">
//                 Dashboard
//               </Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link text-white" to="/problems">
//                 Problems
//               </Link>
//             </li>

//             <li className="nav-item">
//               <Link className="nav-link text-white" to="/my-submissions">
//                 My Submissions
//               </Link>
//             </li>

//             <li className="nav-item dropdown">
//               <a
//                 className="nav-link dropdown-toggle text-white"
//                 href="#"
//                 role="button"
//                 data-bs-toggle="dropdown"
//                 aria-expanded="false"
//               >
//                 More
//               </a>

//               <ul className="dropdown-menu">
//                 <li>
//                   <Link className="dropdown-item" to="/certificates">
//                     Certificates
//                   </Link>
//                 </li>

//                 <li>
//                   <Link className="dropdown-item" to="/hackthons">
//                     Hackathons
//                   </Link>
//                 </li>

//                 <li>
//                   <Link className="dropdown-item" to="/leaderboard">
//                     Leaderboard
//                   </Link>
//                 </li>

//                 <li>
//                   <Link className="dropdown-item" to="/register">
//                     Register
//                   </Link>
//                 </li>
//               </ul>
//             </li>

//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Nav;

  

// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// const Nav = () => {

//   const [showDropdown, setShowDropdown] = useState(false);
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     setShowDropdown(false);
//     navigate("/login");
//   };

//   const token = localStorage.getItem("token");

//   return (
//     <nav style={{
  //  backgroundColor: '#124E66',
//       height: '90px',
//       display: 'flex',
//       alignItems: 'center',
//       padding: '0 30px',
//       justifyContent: 'space-between'
//     }}>

//       <h3 style={{ color: 'white' }}>SpaceCoder</h3>

//       <div style={{
//         display: 'flex',
//         alignItems: 'center',
//         gap: '25px'
//       }}>

//         {token && (
//           <>
//             <Link to="/" style={linkStyle}>Dashboard</Link>
//             <Link to="/problems" style={linkStyle}>Problems</Link>
//             <Link to="/my-submissions" style={linkStyle}>My Submissions</Link>
//             <Link to="/profile" style={linkStyle}>
//     My Profile
// </Link>
//           </>
//         )}

//         <div style={{ position: 'relative' }}>

//           <button
//             onClick={() => setShowDropdown(!showDropdown)}
//             style={{
//               background: 'transparent',
//               color: 'white',
//               border: 'none',
//               cursor: 'pointer',
//               fontSize: '16px'
//             }}
//           >
//             More {showDropdown ? '▲' : '▼'}
//           </button>

//           {showDropdown && (
//             <div style={{
//               position: 'absolute',
//               top: '35px',
//               right: 0,
//               backgroundColor: 'white',
//               minWidth: '170px',
//               boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
//               borderRadius: '5px',
//               zIndex: 9999
//             }}>

//               {token ? (
//                 <>
//                   <Link to="/certificates" style={dropdownStyle}
//                     onClick={() => setShowDropdown(false)}>
//                     Certificates
//                   </Link>

//                   <Link to="/hackthons" style={dropdownStyle}
//                     onClick={() => setShowDropdown(false)}>
//                     Hackathons
//                   </Link>

//                   <Link to="/leaderboard" style={dropdownStyle}
//                     onClick={() => setShowDropdown(false)}>
//                     Leaderboard
//                   </Link>

//                   <button
//                     onClick={handleLogout}
//                     style={{
//                       ...dropdownStyle,
//                       width: '100%',
//                       border: 'none',
//                       background: 'white',
//                       textAlign: 'left',
//                       cursor: 'pointer',
//                       fontSize: '16px'
//                     }}
//                   >
//                     Logout
//                   </button>
//                 </>
//               ) : (
//                 <>
//                   <Link to="/register" style={dropdownStyle}>
//                     Register
//                   </Link>

//                   <Link to="/login" style={dropdownStyle}>
//                     Log in
//                   </Link>
                  
//                 </>
//               )}

//             </div>
//           )}

//         </div>

//       </div>
//     </nav>
//   );
// };

// const linkStyle = {
//   color: 'white',
//   textDecoration: 'none'
// };

// const dropdownStyle = {
//   display: 'block',
//   padding: '12px',
//   color: '#124E66',
//   textDecoration: 'none'
// };

// export default Nav;


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Nav = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setShowDropdown(false);
    navigate("/login");
  };

  const token = localStorage.getItem("token");

  return (
    <nav
      style={{
        backgroundColor: "#2E3944",
        height: "90px",
        display: "flex",
        alignItems: "center",
        padding: "0 30px",
        justifyContent: "space-between",
        borderBottom: "1px solid #748D92",
      }}
    >
      <h3 style={{ color: "#D3D9D4" }}>SpaceCoder</h3>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "25px",
        }}
      >
        {token && (
          <>
            <Link to="/" style={linkStyle}>Dashboard</Link>
            <Link to="/problems" style={linkStyle}>Problems</Link>
            <Link to="/my-submissions" style={linkStyle}>
              My Submissions
            </Link>
            <Link to="/profile" style={linkStyle}>My Profile</Link>
          </>
        )}

        <div style={{ position: "relative" }}>
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            style={{
              background: "transparent",
              color: "#D3D9D4",
              border: "1px solid #748D92",
              cursor: "pointer",
              fontSize: "16px",
              padding: "10px 14px",
              borderRadius: "6px",
            }}
          >
            More {showDropdown ? "▲" : "▼"}
          </button>

          {showDropdown && (
            <div
              style={{
                position: "absolute",
                top: "45px",
                right: 0,
                backgroundColor: "#2E3944",
                minWidth: "170px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                border: "1px solid #748D92",
                borderRadius: "6px",
                zIndex: 9999,
              }}
            >
              {token ? (
                <>
                  <Link
                    to="/certificates"
                    style={dropdownStyle}
                    onClick={() => setShowDropdown(false)}
                  >
                    Certificates
                  </Link>

                  {/* <Link
                    to="/http://localhost:5174"
                    style={dropdownStyle}
                    onClick={() => setShowDropdown(false)}
                  > */}
                    {/* Hackathons
                  </Link> */}
                  <a
  href="http://localhost:5174/"
  style={dropdownStyle}
  onClick={() => setShowDropdown(false)}
>
  Hackathons
</a>
<a
  href="http://localhost:5175/"
  style={dropdownStyle}
>
  Leaderboard
</a>

                  <button
                    onClick={handleLogout}
                    style={{
                      ...dropdownStyle,
                      width: "100%",
                      border: "none",
                      background: "transparent",
                      textAlign: "left",
                      cursor: "pointer",
                      fontSize: "16px",
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/register" style={dropdownStyle}>
                    Register
                  </Link>

                  <Link to="/login" style={dropdownStyle}>
                    Log in
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

const linkStyle = {
  color: "#D3D9D4",
  textDecoration: "none",
  fontSize: "16px",
};

const dropdownStyle = {
  display: "block",
  padding: "12px",
  color: "#D3D9D4",
  textDecoration: "none",
};

export default Nav;
