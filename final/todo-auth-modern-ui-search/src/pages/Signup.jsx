import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

export default function Signup(){
 const nav = useNavigate();
 const [form,setForm] = useState({name:"",email:"",password:""});

 const change=e=>setForm({...form,[e.target.name]:e.target.value});

 const submit=async e=>{
  e.preventDefault();
  await axios.post("http://localhost:3001/users",form);
  nav("/login");
 };

 return (
  <div className="signup-page">
   <form className="signup-card" onSubmit={submit}>
    <h2>Create Account</h2>
    <p className="signup-sub">Join and start organizing your tasks.</p>
    <input className="signup-input" name="name" placeholder="Name" required onChange={change}/>
    <input className="signup-input" name="email" placeholder="Email" required onChange={change}/>
    <input className="signup-input" type="password" name="password" placeholder="Password" required onChange={change}/>
    <button type="submit" className="signup-btn">Register</button>
   </form>
  </div>
 );
}
