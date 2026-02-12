export default function ProductCard({p}){
  return (
    <div className="card">
      <img src={p.image || '/placeholder.svg'} className="product-img" alt={p.name} />
      <h3 style={{margin:'8px 0 4px'}}>{p.name}</h3>
      <p style={{margin:0,color:'var(--muted)'}}>{p.description}</p>
      <div style={{marginTop:8,fontWeight:600}}>{p.price ? `₦${p.price}` : 'Contact for price'}</div>
    </div>
  )
}
