import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const AUTH_KEY = "todo_user";

export default function Login(){
 const nav = useNavigate();
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");

 const login=async e=>{
  e.preventDefault();
  const res = await axios.get("http://localhost:3001/users");
  const u = res.data.find(x=>x.email===email && x.password===password);
  if(u) {
   localStorage.setItem(AUTH_KEY, JSON.stringify({ id: u.id, name: u.name, email: u.email }));
   nav("/todo");
  } else alert("Invalid login");
 };

 return (
  <div className="login-page">
   <form className="login-card" onSubmit={login}>
    <h2>Login</h2>
    <input className="login-input" placeholder="Email" required onChange={e=>setEmail(e.target.value)}/>
    <input className="login-input" type="password" placeholder="Password" required onChange={e=>setPassword(e.target.value)}/>
    <button type="submit" className="login-btn">Login</button>
    <p className="login-link-text">Don't have an account? <Link to="/signup" className="login-link">Sign up</Link></p>
   </form>
  </div>
 );
}
