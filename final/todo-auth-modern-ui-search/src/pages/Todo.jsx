import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import "./Todo.css";

const AUTH_KEY = "todo_user";

export default function Todo(){
 const nav = useNavigate();
 const [text,setText]=useState("");
 const [search,setSearch]=useState("");
 const [todos,setTodos]=useState([]);

 const load=async()=>{
  const res = await axios.get("http://localhost:3001/todos");
  setTodos(res.data);
 };

 useEffect(()=>{ load(); },[]);
 useEffect(()=>{
  if(!localStorage.getItem(AUTH_KEY)) nav("/signup", { replace: true });
 },[]);

 const add=async()=>{
  if(!text) return;
  await axios.post("http://localhost:3001/todos",{text,done:false});
  setText("");
  load();
 };

 const del=async id=>{
  await axios.delete(`http://localhost:3001/todos/${id}`);
  load();
 };

 const toggle=async t=>{
  await axios.patch(`http://localhost:3001/todos/${t.id}`,{done:!t.done});
  load();
 };

 const filtered = todos.filter(t=>t.text.toLowerCase().includes(search.toLowerCase()));
 const pending = todos.filter(t=>!t.done).length;

 return (
  <div className="todo-page">
   <Navbar/>
   <div className="todo-wrap">
    <div className="todo-header">
     <h2 className="todo-title">Todo Dashboard</h2>
     <span className="todo-badge">Pending: {pending}</span>
    </div>

    <div className="todo-add-row">
     <input className="todo-input" value={text} onChange={e=>setText(e.target.value)} placeholder="Add new task"/>
     <button type="button" className="todo-btn todo-btn-add" onClick={add}>Add</button>
    </div>

    <input
     className="todo-input todo-search"
     placeholder="Search tasks..."
     value={search}
     onChange={e=>setSearch(e.target.value)}
    />

    <div className="todo-list">
     {filtered.map(t=>(
      <div className={t.done ? "todo-row todo-row-done" : "todo-row"} key={t.id}>
       <span>{t.text}</span>
       <div className="todo-actions">
        <button type="button" className="todo-btn todo-btn-done" onClick={()=>toggle(t)}>Done</button>
        <button type="button" className="todo-btn todo-btn-del" onClick={()=>del(t.id)}>Delete</button>
       </div>
      </div>
     ))}
    </div>
   </div>
  </div>
 );
}
