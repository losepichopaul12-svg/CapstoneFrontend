import { useState } from "react";
import{Link} from "react-router-dom"
// import "./Register.css";



function Register(){
const Roles=["Jobseeker","Employer","Admin"];
const[selected,setselected]=useState("");
const[name,setname]=useState("");
const[email,setemail]=useState("");
const[gender,setgender]=useState("")

const HandleSubmit= async(e)=>{
    e.preventDefault();
   
    if(name==="" && email==="" ){
        alert("input your details in the form to proceed")

    }
     alert("your details submitted successfully");
   
}
    return(
       <div className="container d-flex justify-content-center align-items-center min-vh-100 " >
      <div className="col-md-6 col-lg-5">
      <div className="card shadow p-4">
        <h3 className="text-center mb-3">Create An Account</h3>
        <hr />

        <form onSubmit={HandleSubmit}>
          
          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label">Enter Full Names</label>
            <input
              type="text"
              className="form-control"
              placeholder="Jordan Walker"
              value={name}
              onChange={(e) =>setname(e.target.value)}
           required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Your Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="johnjoe@gmail.com"
              value={email}
              onChange={(e) => setemail(e.target.value)}
            required

            />
          </div>

          {/* Gender */}
          <div className="mb-3">
            <label className="form-label mb-2 d-block">Gender</label>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
                value="Male"
                onChange={(e) => setgender(e.target.value)}
              />
              <label className="form-check-label">Male</label>
            </div>

            <div className="form-check form-check-inline">
              <input
                className="form-check-input"
                type="radio"
                name="gender"
                value="Female"
                onChange={(e) => setgender(e.target.value)}
              />
              <label className="form-check-label">Female</label>
            </div>
          </div>

          {/* Role */}
          <div className="mb-4">
            <label className="form-label">Role</label>
            <select
              className="form-select"
              value={selected}
              onChange={(e) => setselected(e.target.value)}
            >
              <option value="">Select Role</option>
              {Roles.map((role, index) => (
                <option key={index} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          {/* Button */}
          <button className="btn btn-primary w-100">
            Register
          </button>

          <p className="text-center mt-3">
            Already have an account?{" "}
            <Link to="/Login">Sign in</Link>
          </p>

        </form>
      </div>
      </div>
    </div>
    )
}

export default Register;