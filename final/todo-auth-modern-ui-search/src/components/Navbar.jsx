import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const AUTH_KEY = "todo_user";

export default function Navbar(){
 const nav = useNavigate();
 const [user] = useState(() => {
  try { return JSON.parse(localStorage.getItem(AUTH_KEY)); } catch { return null; }
 });

 const logout = () => {
  localStorage.removeItem(AUTH_KEY);
  nav("/login");
 };

 return (
  <nav className="nav">
    <div className="nav-logo">TodoPro</div>
    {user ? (
      <button type="button" className="nav-btn" onClick={logout}>Logout</button>
    ) : (
      <button type="button" className="nav-btn" onClick={()=>nav("/signup")}>Sign Up</button>
    )}
  </nav>
 );
}