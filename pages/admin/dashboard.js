import {useEffect,useState} from 'react';

function getAuth(){return localStorage.getItem('adminToken')}

export default function Dashboard(){
  const [products,setProducts]=useState([]);
  const [messages,setMessages]=useState([]);
  const [loading,setLoading]=useState(true);
  const [newProd,setNewProd]=useState({name:'',description:'',price:''});
  const [editingId,setEditingId]=useState(null);
  const [replies,setReplies]=useState({});

  useEffect(()=>{loadAll()},[]);

  async function loadAll(){
    setLoading(true);
    const p = await fetch('/api/products').then(r=>r.json());
    const m = await fetch('/api/admin/messages',{headers:{Authorization:'Bearer '+getAuth()}}).then(r=>r.json());
    setProducts(p||[]);setMessages(m||[]);setLoading(false);
  }

  async function addProduct(e){
    e.preventDefault();
    const payload = {...newProd};
    if(newProd._imageFile){
      const file = newProd._imageFile;
      payload.imageBase64 = await new Promise((resolve)=>{
        const reader = new FileReader();
        reader.onload = ()=>resolve(reader.result);
        reader.readAsDataURL(file);
      });
    }
    const res = await fetch('/api/products',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    if(res.ok){setNewProd({name:'',description:'',price:''});loadAll()} else alert('Error');
  }

  async function startEdit(p){
    setEditingId(p._id);
    setNewProd({name:p.name||'',description:p.description||'',price:p.price||'',_imageFile:null});
  }

  async function cancelEdit(){
    setEditingId(null);
    setNewProd({name:'',description:'',price:''});
  }

  async function updateProduct(e){
    e.preventDefault();
    const payload = { ...newProd };
    if(newProd._imageFile){
      payload.imageBase64 = await new Promise((resolve)=>{
        const reader = new FileReader();
        reader.onload = ()=>resolve(reader.result);
        reader.readAsDataURL(newProd._imageFile);
      });
    }
    const res = await fetch(`/api/admin/products?id=${editingId}`,{method:'PUT',headers:{'Content-Type':'application/json',Authorization:'Bearer '+getAuth()},body:JSON.stringify(payload)});
    if(res.ok){setEditingId(null);setNewProd({name:'',description:'',price:''});loadAll();} else alert('Error updating');
  }

  async function deleteProduct(id){
    if(!confirm('Delete this product?')) return;
    const res = await fetch(`/api/admin/products?id=${id}`,{method:'DELETE',headers:{Authorization:'Bearer '+getAuth()}});
    if(res.ok) loadAll(); else alert('Delete failed');
  }

  async function sendReply(messageId){
    const replyText = replies[messageId];
    if(!replyText) return alert('Enter reply message');
    const res = await fetch('/api/admin/reply',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+getAuth()},body:JSON.stringify({messageId,replyText})});
    if(res.ok){alert('Reply sent'); setReplies(prev=>({...prev,[messageId]:''}));} else alert('Failed to send reply');
  }

  return (
    <div style={{padding:20}}>
      <h1>Admin Dashboard</h1>
      {loading? <div>Loading...</div> : (
        <div style={{display:'flex',gap:20,alignItems:'flex-start'}}>
          <div style={{flex:1}}>
            <h2>Products</h2>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
              {products.map(p=> (
                <div key={p._id} style={{border:'1px solid #eee',padding:8}}>
                  <strong>{p.name}</strong>
                  <div>{p.price ? `₦${p.price}` : ''}</div>
                  <div style={{marginTop:8}}>
                    <button className="btn secondary" onClick={()=>startEdit(p)}>Edit</button>
                    <button className="btn" style={{background:'#ff6b6b',color:'#fff',marginLeft:8}} onClick={()=>deleteProduct(p._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{marginTop:12}}>{editingId? 'Edit Product' : 'Add Product'}</h3>
            <form onSubmit={editingId? updateProduct : addProduct} style={{maxWidth:420}}>
              <input placeholder="Name" value={newProd.name} onChange={e=>setNewProd({...newProd,name:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}} required/>
              <textarea placeholder="Description" value={newProd.description} onChange={e=>setNewProd({...newProd,description:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}} />
              <input placeholder="Price" value={newProd.price} onChange={e=>setNewProd({...newProd,price:e.target.value})} style={{width:'100%',padding:8,marginBottom:8}} />
              <div style={{marginBottom:8}}>
                <label>Image (optional)</label>
                <input type="file" accept="image/*" onChange={e=>setNewProd({...newProd,_imageFile:e.target.files[0]})} />
              </div>
              <div style={{display:'flex',gap:8}}>
                <button className="btn primary" type="submit">{editingId? 'Update' : 'Add'}</button>
                {editingId && <button type="button" className="btn" onClick={cancelEdit}>Cancel</button>}
              </div>
            </form>
          </div>

          <div style={{width:420}}>
            <h2>Messages</h2>
            {messages.map(m=> (
              <div key={m._id} style={{border:'1px solid #eee',padding:8,marginBottom:8}}>
                <div><strong>{m.name}</strong> — {m.phone} — <small>{m.email}</small></div>
                <div style={{color:'#444',marginTop:6}}>{m.message}</div>
                <div style={{marginTop:8}}>
                  <textarea placeholder="Reply to customer" value={replies[m._id]||''} onChange={e=>setReplies(prev=>({...prev,[m._id]:e.target.value}))} rows={3} style={{width:'100%',padding:8}} />
                  <div style={{display:'flex',gap:8,marginTop:6}}>
                    <button className="btn primary" onClick={()=>sendReply(m._id)}>Send Reply</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
