export default function Home(){
const heroImg="https://raw.githubusercontent.com/eirb11043-sudo/eride-ph/main/Meta_AI_AQMykHSzVFRBRHBathIvhEseXEGGb-S0E9OLkj8FgdqE2mh27NV9WKM6E3NOSSmi_T8ym4bEsQpxQRfMwMcS7EPE_20261201_094531.jpg";
return (
<main style={{fontFamily:"'Manrope',system-ui,sans-serif",margin:0,background:'#FFFFFF',color:'#101418'}}>
<div style={{background:'#101418',padding:'14px 20px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><b style={{fontSize:22,color:'#fff'}}>⚡ E-RIDE <span style={{color:'#20E890'}}>PH</span></b><a href="/booking" style={{background:'#20E890',color:'#101418',padding:'8px 16px',borderRadius:20,textDecoration:'none',fontWeight:'bold',fontSize:13}}>Book a Ride</a></div>
<section style={{background:'#101418',color:'#fff',padding:'0 0 40px'}}>
<img src={heroImg} alt="E-RIDE PH" style={{width:'100%',height:'auto',maxHeight:520,objectFit:'contain',background:'#000',display:'block',margin:'0 auto'}} />
<div style={{maxWidth:1000,margin:'0 auto',padding:'24px 20px 0',textAlign:'center'}}>
<p style={{color:'#20E890',fontWeight:'bold',letterSpacing:3,fontSize:12}}>RIDE SMART • RIDE ELECTRIC • RIDE GREEN</p>
<h1 style={{fontSize:44,lineHeight:1.05,margin:'12px 0'}}>THE FUTURE OF<br/>RIDING IS <span style={{color:'#20E890'}}>ELECTRIC.</span></h1>
<p style={{fontSize:18,color:'#CBD5E1',maxWidth:650,margin:'0 auto 20px'}}>Move smarter, travel greener, and experience convenient electric rides with E-RIDE PH.</p>
<div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap'}}><a href="/booking" style={{background:'#20E890',color:'#101418',padding:'16px 28px',borderRadius:14,textDecoration:'none',fontWeight:'bold'}}>Book a Ride →</a><a href="/driver" style={{background:'#fff',color:'#101418',padding:'16px 28px',borderRadius:14,textDecoration:'none',fontWeight:'bold'}}>Become a Driver</a></div>
</div>
</section>
<section style={{maxWidth:1000,margin:'0 auto',padding:'40px 20px'}}>
<h2 style={{fontSize:30}}>Moving the Philippines Toward a Smarter Future.</h2>
<p style={{fontSize:17,color:'#68737D',lineHeight:1.6}}>E-RIDE PH is a modern electric mobility platform designed to make everyday transportation more convenient, accessible, and sustainable.</p>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:14,marginTop:16}}>
<div style={{background:'#fff',padding:20,borderRadius:18,border:'1px solid #eee'}}><h3>🏍️ Electric Motorcycle Rides</h3><p style={{color:'#68737D'}}>Fast E-Moto for everyday trips.</p><b>From ₱49</b></div>
<div style={{background:'#fff',padding:20,borderRadius:18,border:'1px solid #eee'}}><h3>🛵 Electric Scooter Rides</h3><p style={{color:'#68737D'}}>Light eco rides for short trips.</p><b>From ₱39</b></div>
<div style={{background:'#123C32',color:'#fff',padding:20,borderRadius:18}}><h3>📍 Ride Booking</h3><p style={{color:'#CBD5E1'}}>Book in seconds. Real database.</p><a href="/booking" style={{color:'#20E890',fontWeight:'bold'}}>Book Now →</a></div>
</div>
</section>
<section style={{maxWidth:1000,margin:'0 auto',padding:'20px',textAlign:'center'}}>
<div style={{background:'#FEF9C3',padding:20,borderRadius:16}}><h3 style={{margin:0}}>🔥 Early Bird — ₱9,999 Only</h3><p>1 city license • Passenger + Driver demo • 1 month support</p><b>G Cash: 09677185339 — Exequiel Ian Raymond Bas</b></div>
</section>
<footer style={{background:'#101418',color:'#fff',padding:'32px 20px',textAlign:'center'}}><b style={{fontSize:20}}>⚡ E-RIDE <span style={{color:'#20E890'}}>PH</span></b><p style={{color:'#94A3B8',fontSize:13}}>Founder & CEO: Exequiel Ian Raymond Bas • exequiel.bas@eride.ph • Cagayan de Oro</p><p style={{color:'#68737D',fontSize:12}}>© 2026 E-RIDE PH — Ride Smart. Ride Electric. Ride Green.</p></footer>
</main>
)
                                                                                                                                                                   }
