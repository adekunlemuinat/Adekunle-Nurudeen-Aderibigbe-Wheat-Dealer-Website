import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import {useEffect,useState} from 'react';

export default function Products(){
  const [products,setProducts] = useState([]);
  useEffect(()=>{fetch('/api/products').then(r=>r.json()).then(d=>setProducts(d||[]))},[])

  return (
    <div>
      <Header />
      <main className="container" style={{paddingTop:20}}>
        <h1>Products</h1>
        <p>We sell high-quality wheat in bulk and retail. Request a quote for bulk orders.</p>
        <div className="grid">
          {products.map(p=> <ProductCard p={p} key={p._id} />)}
        </div>
      </main>
      <Footer />
    </div>
  )
}
