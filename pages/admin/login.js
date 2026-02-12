import {useState} from 'react';
import { useRouter } from 'next/router';

export default function Login(){
  const [form,setForm]=useState({username:'',password:''});
  const [err,setErr]=useState('');
  const router = useRouter();

  async function submit(e){
    e.preventDefault();
    setErr('');
    const res = await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
    const data = await res.json();
    if(res.ok){
      localStorage.setItem('adminToken',data.token);
      router.push('/admin/dashboard');
    } else setErr(data.message || 'Login failed');
  }

  return (
    <div>
      <div style={{padding:20}}>
        <h1>Admin Login</h1>
        <form onSubmit={submit} style={{maxWidth:420}}>
          <div style={{marginBottom:8}}>
            <input placeholder="Username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} style={{width:'100%',padding:8}}/>
          </div>
          <div style={{marginBottom:8}}>
            <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} style={{width:'100%',padding:8}}/>
          </div>
          <button className="btn primary" type="submit">Login</button>
          <div style={{color:'red',marginTop:8}}>{err}</div>
        </form>
      </div>
    </div>
  )
}
