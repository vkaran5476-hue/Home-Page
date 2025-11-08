import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({name:"", email:"", phone:"", message:""});
  const [status, setStatus] = useState("");
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
   
    if(!form.name || !form.email || !form.phone || !form.message){
      setStatus("All fields are required");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailPattern.test(form.email)){
      setStatus("Invalid email");
      return;
    }
    
    
    const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(form)
    });
    
    if(res.status === 200){
      setStatus("Form Submitted");
      setForm({name:"", email:"", phone:"", message:""}); 
    } else {
      setStatus("Something went wrong");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} />
      <input placeholder="Email" value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
      <input placeholder="Phone" value={form.phone} onChange={(e)=>setForm({...form, phone:e.target.value})} />
      <textarea placeholder="Message" value={form.message} onChange={(e)=>setForm({...form, message:e.target.value})}></textarea>
      
      <button type="submit">Send</button>
      
      {status && <p>{status}</p>}
    </form>
  );
}
