export default function Home(){
return (
<main style={{fontFamily:'system-ui',margin:0,background:'#101418',color:'#fff'}}>
<div style={{background:'#064E3B',padding:'14px 20px',display:'flex',justifyContent:'space-between'}}><b style={{fontSize:22}}>⚡ E-RIDE <span style={{color:'#00C853'}}>PH</span></b><span style={{background:'#00C853',color:'#000',padding:'6px 14px',borderRadius:20,fontWeight:'bold',fontSize:12}}>● LIVE • CDO</span></div>
<div style={{width:'100%',background:'#000'}}>
<img src="https://raw.githubusercontent.com/eirb11043-sudo/eride-ph/main/Meta_AI_AQMykHSzVFRBRHBathIvhEseXEGGb-S0E9OLkj8FgdqE2mh27NV9WKM6E3NOSSmi_T8ym4bEsQpxQRfMwMcS7EPE_20261201_094531.jpg" alt="E-RIDE PH" style={{width:'100%',height:'auto',minHeight:280,objectFit:'cover',display:'block'}} />
</div>
<div style={{maxWidth:1000,margin:'0 auto',padding:24,background:'#fff',color:'#101418',borderRadius:20,marginTop:-20,position:'relative',boxShadow:'0 20px 50px rgba(0,0,0,0.3)'}}>
<p style={{color:'#00C853',fontWeight:'bold',letterSpacing:2,fontSize:12,margin:0}}>ELECTRIC MOBILITY • PHILIPPINES</p>
<h1 style={{fontSize:42,lineHeight:1.05,margin:'10px 0'}}>Ride Smart.<br/>Ride Electric.<br/><span style={{color:'#00C853'}}>Ride Green.</span></h1>
<p style={{fontSize:18,color:'#475569'}}>Safe, affordable, eco-friendly electric rides in Cagayan de Oro. Book in seconds, pay via G Cash or Cash.</p>
<div style={{display:'flex',gap:10,flexWrap:'wrap',flexDirection:'column'}}>
<a href="/booking" style={{background:'#00C853',color:'#000',padding:'16px 26px',borderRadius:14,textDecoration:'none',fontWeight:'bold',textAlign:'center'}}>📍 Book a Ride →</a>
<a href="/driver" style={{background:'#101418',color:'#fff',padding:'16px 26px',borderRadius:14,textDecoration:'none',fontWeight:'bold',textAlign:'center'}}>🏍️ Become a Driver</a>
</div>
<div style={{display:'flex',gap:8,flexWrap:'wrap',marginTop:16,fontSize:13}}><span>✅ Verified Drivers</span><span>✅ G Cash Secure</span><span>⭐ 4.9 Rating</span><span>🌿 100% Electric</span></div>
<h2 style={{marginTop:30}}>Choose Your Ride</h2>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:14}}>
<div style={{border:'1px solid #eee',padding:18,borderRadius:16}}><h3>🛵 E-Scooter Eco</h3><p>Perfect for short trips</p><b style={{fontSize:22}}>₱39</b></div>
<div style={{background:'#064E3B',color:'#fff',padding:18,borderRadius:16}}><h3>🏍️ E-Moto Standard ★</h3><p>Most Popular • Everyday</p><b style={{fontSize:22}}>₱49</b></div>
<div style={{background:'linear-gradient(135deg,#f59e0b,#ef4444)',color:'#fff',padding:18,borderRadius:16}}><h3>⚡ E-Moto Premium</h3><p>Faster • VIP</p><b style={{fontSize:22}}>₱69</b></div>
</div>
<div style={{background:'#fef9c3',padding:18,borderRadius:16,marginTop:20}}>
<h2 style={{margin:0}}>🔥 Early Bird — ₱9,999 Only</h2>
<p>1 city license • Passenger + Driver demo • 1 month support</p>
<b>G Cash: 09677185339 — Exequiel Ian Raymond Bas</b>
</div>
<p style={{textAlign:'center',color:'#94a3b8',fontSize:13,marginTop:20}}>Founder & CEO: Exequiel Ian Raymond Bas • exequiel.bas@eride.ph • Cagayan de Oro</p>
</div>
</main>
)
}
