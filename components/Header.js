import Link from 'next/link';

export default function Header(){
  return (
    <header className="site-header">
      <div className="container nav">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <img src="/logo.svg" alt="logo" style={{width:44,height:44,borderRadius:6}}/>
          <div style={{color:'white'}}>
            <div style={{fontWeight:700}}>Adekunle Nurudeen Aderibigbe</div>
            <small>Reliable Wheat Supply You Can Trust</small>
          </div>
        </div>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/products">Products</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/admin/login">Admin</Link>
        </nav>
      </div>
    </header>
  )
}
