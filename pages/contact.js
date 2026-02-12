import Header from '../components/Header';
import Footer from '../components/Footer';
import {useState} from 'react';

export default function Contact(){
  const [form,setForm]=useState({name:'',phone:'',email:'',message:''});
  const [status,setStatus]=useState('');

  async function submit(e){
    e.preventDefault();
    setStatus('Sending...');
    const res = await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
    if(res.ok){setStatus('Message sent. We will reply soon.');setForm({name:'',phone:'',email:'',message:''})}
    else setStatus('Error sending message');
  }

  return (
    <div>
      <Header />
      <main className="container" style={{paddingTop:20}}>
        <h1>Contact Us</h1>
        <p>Phone: 08163012527 — WhatsApp: <a href="https://wa.me/234813582542" target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
        <p>Email: <a href="mailto:adekunlenurudeenaderibigbe@gmail.com">adekunlenurudeenaderibigbe@gmail.com</a></p>

        <form onSubmit={submit} style={{maxWidth:600}}>
          <div style={{marginBottom:8}}>
            <label>Name</label>
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required style={{width:'100%',padding:8}} />
          </div>
          <div style={{marginBottom:8}}>
            <label>Phone</label>
            <input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} style={{width:'100%',padding:8}} />
          </div>
          <div style={{marginBottom:8}}>
            <label>Email</label>
            <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={{width:'100%',padding:8}} />
          </div>
          <div style={{marginBottom:8}}>
            <label>Message</label>
            <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} required style={{width:'100%',padding:8}} rows={6} />
          </div>
          <div style={{display:'flex',gap:8}}>
            <button className="btn primary" type="submit">Send Message</button>
            <a className="btn secondary" href="https://wa.me/234813582542" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        </form>
        <div style={{marginTop:12,color:'var(--muted)'}}>{status}</div>
      </main>
      <Footer />
    </div>
  )
}
