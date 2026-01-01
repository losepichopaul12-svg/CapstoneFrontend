
import "./Navbar.css";
// import { useState } from "react"
import {Outlet,Link } from "react-router-dom"

function Navbar(){
// const [isOpen, setIsOpen] = useState(false);

//   const handleClick = () => {
//     setIsOpen(!isOpen);
//   };

  return (
     <>
      <nav className="navbar navbar-expand-lg custom-navbar">
        <div className="container">
          
          {/* Logo */}
          <Link className="navbar-brand" to="/Home">
            Pastoral Community Hub
          </Link>

          {/* Hamburger Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          

          {/* Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/Home">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/Jobs">Jobs</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/Login">Login</Link>
              </li>
              <li className="nav-item">
                <Link  className="nav-link" to="/Register">Register</Link>
              </li>
            </ul>
          </div>

        </div>
      </nav>

      <Outlet />
    </>
  );
}

export default Navbar;