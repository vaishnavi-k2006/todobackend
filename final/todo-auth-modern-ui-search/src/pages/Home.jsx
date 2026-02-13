import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Home.css";

export default function Home(){
 return (
  <div className="home-page">
   <Navbar/>
   <div className="home-center">
     <h1 className="home-title">Modern Todo Pro</h1>
     <p className="home-subtitle">Clean • Fast • Productive</p>
     <div className="home-cta">
       <Link to="/signup" className="home-cta-link home-primary">Get started</Link>
       <Link to="/login" className="home-cta-link home-secondary">Sign in</Link>
     </div>
   </div>
  </div>
 );
}
