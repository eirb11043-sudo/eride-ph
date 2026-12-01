export default function Home(){
return (
<main style={{fontFamily:'system-ui, - apple-system',margin:0,background:'#f8fafc',color:'#0f172a'}}>
<div style={{background:'#022c22',color:'#fff',padding:'12px 20px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><b style={{fontSize:20}}>⚡ E-RIDE <span style={{color:'#4ade80'}}>PH</span></b><span style={{background:'#16a34a',padding:'6px 12px',borderRadius:20,fontSize:12}}>● LIVE • CDO</span></div>
<div style={{maxWidth:1000,margin:'0 auto',padding:0}}>
<img src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200&q=80" alt="E-RIDE PH Electric Motorcycle" style={{width:'100%',height:320,objectFit:'cover',display:'block'}} />
<div style={{padding:24}}>
<div style={{background:'#fff',marginTop:-60,borderRadius:20,padding:24,boxShadow:'0 20px 40px rgba(0,0,0,0.15)',position:'relative'}}>
<p style={{color:'#16a34a',fontWeight:'bold',margin:0,letterSpacing:2,fontSize:12}}>ELECTRIC MOBILITY • CAGAYAN DE ORO</p>
<h1 style={{fontSize:44,lineHeight:1.05,margin:'10px 0'}}>Ride Smart.<br/>Ride Electric.<br/><span style={{color:'#16a34a'}}>Ride Green.</span></h1>
<p style={{fontSize:18,color:'#475569'}}>Safe, affordable, eco-friendly electric rides in CDO. Book in seconds, pay via 【entity-GCash¦canonical_name=GCash】 or Cash.</p>
<div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:16}}>
<a href="/booking" style={{background:'#16a34a',color:'#fff',padding:'16px 26px',borderRadius:14,textDecoration:'none',fontWeight:'bold',boxShadow:'0 10px 20px rgba(22,163,74,0.3)'}}>📍 Book a Ride →</a>
<a href="/driver" style={{background:'#0f172a',color:'#fff',padding:'16px 26px',borderRadius:14,textDecoration:'none',fontWeight:'bold'}}>🏍️ Become a Driver</a>
</div>
<div style={{display:'flex',gap:16,marginTop:20,fontSize:13,color:'#64748b'}}><span>✅ Verified Drivers</span><span>✅ 【entity-GCash¦canonical_name=GCash】 Secure</span><span>⭐ 4.9 Rating</span></div>
</div>
<h2 style={{marginTop:32,fontSize:26}}>Choose Your Ride</h2>
<div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:14}}>
<div style={{background:'#fff',padding:20,borderRadius:18,boxShadow:'0 4px 16px rgba(0,0,0,0.06)'}}><img src="https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&q=80" style={{width:'100%',height:120,objectFit:'cover',borderRadius:12}} /><h3>🛵 E-Scooter Eco</h3><p style={{color:'#64748b'}}>Perfect for short trips</p><p style={{fontSize:22,fontWeight:'bold'}}>₱39 <span style={{fontSize:13,fontWeight:'normal'}}>base fare</span></p></div>
<div style={{background:'#022c22',color:'#fff',padding:20,borderRadius:18,boxShadow:'0 10px 30px rgba(2,44,34,0.3)'}}><img src="https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&q=80" style={{width:'100%',height:120,objectFit:'cover',borderRadius:12}} /><h3>🏍️ E-Moto Standard ★ Most Popular</h3><p style={{color:'#a7f3d0'}}>Fast, comfortable, everyday</p><p style={{fontSize:22,fontWeight:'bold'}}>₱49 <span style={{fontSize:13,fontWeight:'normal'}}>base fare</span></p></div>
<div style={{background:'#fff',padding:20,borderRadius:18,boxShadow:'0 4px 16px rgba(0,0,0,0.06)'}}><img src="https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&q=80" style={{width:'100%',height:120,objectFit:'cover',borderRadius:12}} /><h3>⚡ E-Moto Premium</h3><p style={{color:'#64748b'}}>Faster • Premium ride</p><p style={{fontSize:22,fontWeight:'bold'}}>₱69 <span style={{fontSize:13,fontWeight:'normal'}}>base fare</span></p></div>
</div>
<div style={{background:'#fef9c3',padding:20,borderRadius:18,marginTop:24,border:'1px solid #fde047'}}>
<h2 style={{margin:0}}>🔥 Early Bird — ₱9,999 Only</h2>
<p>Own your own E-RIDE PH in your city! 1 city license • Passenger + Driver demo • 1 month support • ₱9,999 credit to Starter.</p>
<p style={{fontWeight:'bold'}}>GCash: 09677185339 — Exequiel Ian Raymond Bas</p>
<a href="/booking" style={{background:'#16a34a',color:'#fff',padding:'12px 20px',borderRadius:12,textDecoration:'none',display:'inline-block',fontWeight:'bold'}}>Reserve My Slot →</a>
</div>
<div style={{textAlign:'center',padding:20,color:'#94a3b8',fontSize:13}}>
<p>Founder & CEO: Exequiel Ian Raymond Bas • exequiel.bas@eride.ph • Cagayan de Oro, Philippines</p>
<p>© 2026 E-RIDE PH — Ride Smart. Ride Electric. Ride Green.</p>
</div>
</div>
</div>
</main>
)
}
