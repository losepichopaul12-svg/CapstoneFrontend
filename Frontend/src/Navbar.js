
// import "./Navbar.css";
import {Outlet,Link } from "react-router-dom"

function Navbar(){


  return (
     <>
      <nav className="navbar navbar-expand-lg bg-primary custom-navbar">
        <div className="container">
          
          {/* logo symbol */}
          <Link className="navbar-brand text-white" to="/Home">PASTROL COMMUNITY HUB </Link>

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
                <Link className="nav-link text-white  " to="/Home">HOME</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white "to="/Jobs">JOBS</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/Login">LOGIN</Link>
              </li>
              <li className="nav-item">
                <Link  className="nav-link text-white " to="/Register">REGISTER</Link>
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