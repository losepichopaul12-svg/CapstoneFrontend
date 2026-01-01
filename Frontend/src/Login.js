import { useState } from "react" ;
import {Link} from "react-router-dom"
// import "./Login.css"


function   Login(){

    const[email,setemail]=useState("");
    const[password,setpassword]=useState("");

    const HandleSubmit=(e)=>{
        e.preventDefault();
        if(email==="" || password===""){
            alert("Insert Login Credientials ");
            return;
        }
        alert("Login Submitted successfully");
    }
    return(
         <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow p-4">
          <h3 className="text-center mb-2">Welcome Back</h3>
          <p className="text-center text-muted mb-3">
            Login to Pastoral Community Hub
          </p>
          <hr />

          <form onSubmit={HandleSubmit}>
            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                type="email"
                value={email}
                placeholder="Enter your email"
                onChange={(e) => setemail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                className="form-control"
                type="password"
                value={password}
                placeholder="********"
                onChange={(e) => setpassword(e.target.value)}
                required
              />
            </div>

            {/* Button */}
            <button className="btn btn-primary w-100 mt-2">
              Login
            </button>

            <p className="text-center mt-3">
              Don’t have an account?{" "}
              <Link to="/Register">Register</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
    )
}


export default Login;