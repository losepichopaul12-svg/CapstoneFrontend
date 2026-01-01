import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Navbar from "./Navbar.js";
import Home from "./Home.js";
import Jobs from "./Jobs.js";
import Login from "./Login.js";
import Register from "./Register.js"
import Footer from "./Footer.js"
import { BrowserRouter,Routes,Route } from "react-router-dom";


function App() {


  return (
   <BrowserRouter>
    <Routes>
      <Route path='/' element={<Navbar/>}>
        <Route path='/Home' element={<Home/>}></Route>
         <Route path='/Jobs' element={<Jobs/>}></Route>
          <Route path='/Login' element={<Login/>}></Route>
           <Route path='/Register' element={<Register/>}></Route>
          
      </Route>
    </Routes>
     <Footer></Footer>
   </BrowserRouter>
         
    
     
  
    
  );
}

export default App;
