import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { useEffect, useState } from 'react';

export default function Home(){
  const [products,setProducts] = useState([]);

  useEffect(()=>{fetch('/api/products').then(r=>r.json()).then(d=>setProducts(d || []))},[])

  return (
    <div>
      <Header />
      <main className="container" style={{paddingTop:20}}>
        <section className="hero">
          <h1>Adekunle Nurudeen Aderibigbe</h1>
          <p>Reliable Wheat Supply You Can Trust — quality wheat in bulk and retail.</p>
          <div className="cta">
            <a className="btn primary" href="/contact">Contact Us</a>
            <a className="btn secondary" href="/contact">Get a Quote</a>
          </div>
          <div style={{marginTop:12}}>
            <img src="/hero-wheat.svg" alt="wheat" style={{width:'100%',maxHeight:300,objectFit:'cover',borderRadius:8}}/>
          </div>
        </section>

        <h2 style={{marginTop:20}}>Our Products</h2>
        <div className="grid">
          {products.map(p=> <ProductCard p={p} key={p._id} />)}
        </div>
      </main>
      <Footer />
    </div>
  )
}
