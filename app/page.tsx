
export default function Home(){
return (
<main style={{fontFamily:'system-ui',margin:0,background:'#f0fdf4'}}>
<div style={{background:'#16a34a',color:'#fff',padding:'12px 20px',display:'flex',justifyContent:'space-between'}}><b>⚡ E-RIDE PH</b><span>CDO • LIVE</span></div>
<div style={{maxWidth:900,margin:'0 auto',padding:20}}>
<h1 style={{fontSize:40,lineHeight:1.1}}>Ride Smart.<br/>Ride Electric.<br/>Ride Green.</h1>
<p style={{fontSize:18,color:'#444'}}>Electric ride booking in Cagayan de Oro. Safe, affordable, eco-friendly.</p>
<div style={{display:'flex',gap:10,flexWrap:'wrap'}}>
<a href="/booking" style={{background:'#16a34a',color:'#fff',padding:'14px 22px',borderRadius:12,textDecoration:'none',fontWeight:'bold'}}>📍 Book a Ride</a>
<a href="/driver" style={{background:'#111',color:'#fff',padding:'14px 22px',borderRadius:12,textDecoration:'none',fontWeight:'bold'}}>🏍️ Become a Driver</a>
<a href="/admin" style={{background:'#fff',border:'1px solid #ddd',padding:'14px 22px',borderRadius:12,textDecoration:'none'}}>Admin</a>
</div>
<h2 style={{marginTop:30}}>Ride Options</h2>
<div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:12}}>
<div style={{background:'#fff',padding:16,borderRadius:16,border:'1px solid #eee'}}><b>🛵 E-Scooter Eco</b><p>₱39 base • Up to 5km • Eco</p></div>
<div style={{background:'#fff',padding:16,borderRadius:16,border:'2px solid #16a34a'}}><b>🏍️ E-Moto Standard</b><p>₱49 base • Most Popular</p></div>
<div style={{background:'#fff',padding:16,borderRadius:16,border:'1px solid #eee'}}><b>⚡ E-Moto Premium</b><p>₱69 base • Faster</p></div>
</div>
<h2>How It Works</h2>
<p>1. Book → 2. Driver Accepts → 3. Ride → 4. Pay via 【entity-GCash¦canonical_name=GCash】 / Cash</p>
<h2>Early Bird ₱9,999</h2>
<p style={{background:'#fef9c3',padding:16,borderRadius:12}}>1 city license • Passenger + Driver demo • 1 month support<br/>【entity-GCash¦canonical_name=GCash】: <b>09677185339 - Exequiel Ian Raymond Bas</b></p>
<p style={{color:'#666'}}>Founder: Exequiel Ian Raymond Bas • exequiel.bas@eride.ph • Cagayan de Oro</p>
</div>
</main>
)
}
