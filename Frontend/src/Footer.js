import{Outlet,Link} from "react-router-dom"
// import "./Footer.css";

function Footer(){


    return(
      <>
          <footer className="bg-primary text-light py-4 mt-5">
      <div className="container">

     
        <ul className="nav justify-content-center mb-3">
          <li className="nav-item">
            <Link className="nav-link text-white" to="/Home">HOME</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/Jobs">JOBS</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/Login">LOGIN</Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/Register">REGISTER</Link>
          </li>
        </ul>

      
        <div className="text-center small">
          <p className="mb-1">
            Developed & Maintained by <strong>Trust Shield Technologies</strong>
          </p>
          <p className="mb-0">
            &copy;2025 Pastrol community Hub. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
<Outlet/>
</>
      
    )
}

export default Footer;