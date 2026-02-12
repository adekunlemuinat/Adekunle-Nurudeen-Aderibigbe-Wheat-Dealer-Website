import Header from '../components/Header';
import Footer from '../components/Footer';

export default function About(){
  return (
    <div>
      <Header />
      <main className="container" style={{paddingTop:20}}>
        <h1>About Us</h1>
        <p>Adekunle Nurudeen Aderibigbe is a reputable wheat dealer supplying high-quality wheat to farmers, millers and retailers. With years of experience in the grain market, we ensure quality, timely delivery and transparent pricing.</p>

        <h2>Mission</h2>
        <p>To consistently supply premium wheat and build long-term partnerships with our customers.</p>

        <h2>Vision</h2>
        <p>To be a leading wheat supplier known for quality, reliability and ethical practices.</p>

        <h2>Why Trust Us</h2>
        <ul>
          <li>Quality-assured wheat</li>
          <li>Transparent pricing and bulk discounts</li>
          <li>Fast delivery and reliable logistics</li>
        </ul>
      </main>
      <Footer />
    </div>
  )
}
