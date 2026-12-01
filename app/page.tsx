export default function Home(){
const heroImg="https://raw.githubusercontent.com/eirb11043-sudo/eride-ph/main/Meta_AI_AQMykHSzVFRBRHBathIvhEseXEGGb-S0E9OLkj8FgdqE2mh27NV9WKM6E3NOSSmi_T8ym4bEsQpxQRfMwMcS7EPE_20261201_094531.jpg";
return (
<main style={{fontFamily:"'Manrope',system-ui,sans-serif",margin:0,background:'#FFFFFF',color:'#101418'}}>
{/* NAV */}
<div style={{background:'#101418',padding:'14px 20px',display:'flex',justifyContent:'space-between',alignItems:'center',position:'sticky',top:0,zIndex:10}}><b style={{fontSize:22,color:'#fff'}}>⚡ E-RIDE <span style={{color:'#20E890'}}>PH</span></b><div style={{display:'flex',gap:12}}><a href="#services" style={{color:'#fff',textDecoration:'none',fontSize:13}}>Services</a><a href="#how" style={{color:'#fff',textDecoration:'none',fontSize:13}}>How It Works</a><a href="/booking" style={{background:'#20E890',color:'#101418',padding:'8px 16px',borderRadius:20,textDecoration:'none',fontWeight:'bold',fontSize:13}}>Book a Ride</a></div></div>

{/* HERO */}
<section style={{background:'#101418',color:'#fff',padding:'0 0 40px'}}>
<img src={heroImg} alt="E-RIDE PH" style={{width:'100%',height:'auto',maxHeight:520,objectFit:'contain',background:'#000',display:'block',margin:'0 auto'}} />
<div style={{maxWidth:1000,margin:'0 auto',padding:'24px 20px 0',textAlign:'center'}}>
<p style={{color:'#20E890',fontWeight:'bold',letterSpacing:3,fontSize:12}}>RIDE SMART • RIDE ELECTRIC • RIDE GREEN</p>
<h1 style={{fontSize:44,lineHeight:1.05,margin:'12px 0'}}>THE FUTURE OF<br/>RIDING IS <span style={{color:'#20E890'}}>ELECTRIC.</span></h1>
<p style={{fontSize:18,color:'#CBD5E1',maxWidth:650,margin:'0 auto 20px'}}>Move smarter, travel greener, and experience convenient electric rides with E-RIDE PH.</p>
<div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap'}}><a href="/booking" style={{background:'#20E890',color:'#101418',padding:'16px 28px',borderRadius:14,textDecoration:'none',fontWeight:'bold'}}>Book a Ride →</a><a href="/driver" style={{background:'#fff',color:'#101418',padding:'16px 28px',borderRadius:14,textDecoration:'none',fontWeight:'bold'}}>Become a Driver</a></div>
<div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap',marginTop:16,fontSize:13,color:'#94A3B8'}}><span>✅ Verified Drivers</span><span>✅ G Cash Secure</span><span>⭐ 4.9 Rating</span><span>🌿 100% Electric</span></div>
</div>
</section>

{/* ABOUT */}
<section style={{maxWidth:1000,margin:'0 auto',padding:'40px 20px'}}>
<h2 style={{fontSize:30,marginBottom:8}}>Moving the Philippines Toward a Smarter Future.</h2>
<p style={{fontSize:17,color:'#68737D',lineHeight:1.6}}>E-RIDE PH is a modern electric mobility platform designed to make everyday transportation more convenient, accessible, and sustainable. Through innovative technology and electric transportation, we aim to help riders and drivers move smarter.</p>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:14,marginTop:20}}>
<div style={{background:'#F3F5F4',padding:18,borderRadius:16}}><b>🛵 100% Electric</b><p style={{color:'#68737D',margin:'6px 0 0'}}>Clean, quiet, modern rides.</p></div>
<div style={{background:'#F3F5F4',padding:18,borderRadius:16}}><b>🛡️ Safe & Verified</b><p style={{color:'#68737D',margin:'6px 0 0'}}>Verified driver profiles + GPS tracking.</p></div>
<div style={{background:'#F3F5F4',padding:18,borderRadius:16}}><b>💰 Affordable</b><p style={{color:'#68737D',margin:'6px 0 0'}}>Fair fares from ₱39. Pay via G Cash or Cash.</p></div>
</div>
</section>

{/* SERVICES */}
<section id="services" style={{background:'#F3F5F4',padding:'40px 20px'}}>
<div style={{maxWidth:1000,margin:'0 auto'}}>
<h2 style={{fontSize:30}}>Our Services</h2>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:14,marginTop:16}}>
<div style={{background:'#fff',padding:20,borderRadius:18}}><h3>🏍️ Electric Motorcycle Rides</h3><p style={{color:'#68737D'}}>Fast, comfortable E-Moto for everyday trips.</p><b>From ₱49</b></div>
<div style={{background:'#fff',padding:20,borderRadius:18}}><h3>🛵 Electric Scooter Rides</h3><p style={{color:'#68737D'}}>Light, eco rides for short trips.</p><b>From ₱39</b></div>
<div style={{background:'#123C32',color:'#fff',padding:20,borderRadius:18}}><h3>📍 Ride Booking</h3><p style={{color:'#CBD5E1'}}>Book in seconds. Pickup + destination + fare estimate.</p><a href="/booking" style={{color:'#20E890',fontWeight:'bold'}}>Book Now →</a></div>
<div style={{background:'#fff',padding:20,borderRadius:18}}><h3>🏍️ Driver Opportunities</h3><p style={{color:'#68737D'}}>Join the electric community. Daily earnings.</p><a href="/driver" style={{color:'#101418',fontWeight:'bold'}}>Apply →</a></div>
<div style={{background:'#fff',padding:20,borderRadius:18}}><h3>📡 Smart Ride Tracking</h3><p style={{color:'#68737D'}}>GPS tracking, booking records, ride history.</p></div>
<div style={{background:'#fff',padding:20,borderRadius:18}}><h3>🌿 Sustainable Transportation</h3><p style={{color:'#68737D'}}>Ride electric. Help build a greener tomorrow.</p></div>
</div>
</div>
</section>

{/* HOW IT WORKS */}
<section id="how" style={{maxWidth:1000,margin:'0 auto',padding:'40px 20px'}}>
<h2 style={{fontSize:30}}>How It Works</h2>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:14,marginTop:16}}>
<div style={{border:'1px solid #eee',padding:20,borderRadius:18}}><b style={{color:'#20E890',fontSize:22}}>STEP 1</b><h3>Choose Your Destination</h3><p style={{color:'#68737D'}}>Enter pickup and destination.</p></div>
<div style={{border:'1px solid #eee',padding:20,borderRadius:18}}><b style={{color:'#20E890',fontSize:22}}>STEP 2</b><h3>Find Your Ride</h3><p style={{color:'#68737D'}}>Choose E-Moto or E-Scooter.</p></div>
<div style={{border:'1px solid #eee',padding:20,borderRadius:18}}><b style={{color:'#20E890',fontSize:22}}>STEP 3</b><h3>Confirm Your Booking</h3><p style={{color:'#68737D'}}>Review fare + details before confirming.</p></div>
<div style={{border:'1px solid #eee',padding:20,borderRadius:18}}><b style={{color:'#20E890',fontSize:22}}>STEP 4</b><h3>Ride Smart</h3><p style={{color:'#68737D'}}>Track your driver and enjoy your journey.</p></div>
</div>
</section>

{/* PASSENGER APP */}
<section style={{background:'#101418',color:'#fff',padding:'40px 20px'}}>
<div style={{maxWidth:1000,margin:'0 auto',textAlign:'center'}}>
<h2 style={{fontSize:30}}>Passenger App Preview</h2>
<p style={{color:'#CBD5E1'}}>Login • Dashboard • GPS Map • Pickup • Destination • Fare Estimate • Driver Tracking • Booking Status • Ride History • Profile</p>
<div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap',marginTop:20}}>
<div style={{background:'#fff',color:'#101418',width:160,padding:16,borderRadius:20}}><b>📍 Book</b><p style={{fontSize:13,color:'#68737D'}}>Divisoria → USTP<br/>₱49 • 12 mins</p></div>
<div style={{background:'#fff',color:'#101418',width:160,padding:16,borderRadius:20}}><b>🗺️ GPS Map</b><p style={{fontSize:13,color:'#68737D'}}>Live driver tracking<br/>CDO Pilot</p></div>
<div style={{background:'#fff',color:'#101418',width:160,padding:16,borderRadius:20}}><b>⭐ History</b><p style={{fontSize:13,color:'#68737D'}}>Your rides<br/>4.9 Rating</p></div>
</div>
<a href="/booking" style={{display:'inline-block',marginTop:20,background:'#20E890',color:'#101418',padding:'14px 26px',borderRadius:14,textDecoration:'none',fontWeight:'bold'}}>Try Booking Demo →</a>
</div>
</section>

{/* DRIVER */}
<section style={{maxWidth:1000,margin:'0 auto',padding:'40px 20px'}}>
<h2 style={{fontSize:30}}>Drive With E-RIDE PH.</h2>
<p style={{color:'#68737D',fontSize:17}}>Join a growing electric mobility community and explore opportunities to provide convenient transportation services.</p>
<p>✅ Driver registration • ✅ Verification • ✅ Ride requests • ✅ Navigation • ✅ Earnings dashboard • ✅ Ride history</p>
<a href="/driver" style={{background:'#101418',color:'#fff',padding:'16px 26px',borderRadius:14,textDecoration:'none',fontWeight:'bold',display:'inline-block'}}>Apply as a Driver →</a>
</section>

{/* SAFETY + GREEN */}
<section style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:0}}>
<div style={{background:'#123C32',color:'#fff',padding:'32px 20px'}}><h2>Every Ride. Every Journey. Safety Matters.</h2><p style={{color:'#CBD5E1'}}>Verified driver profiles • Ride details • GPS tracking • Booking records • Customer support • Ride safety guidelines.</p></div>
<div style={{background:'#20E890',color:'#101418',padding:'32px 20px'}}><h2>Ride Electric. Help Build a Greener Tomorrow.</h2><p>Clean, quiet, electric mobility for Philippine cities. No smoke, less noise, smarter future.</p></div>
</section>

{/* CTA */}
<section style={{maxWidth:1000,margin:'0 auto',padding:'40px 20px',textAlign:'center'}}>
<h2 style={{fontSize:32}}>Your Next Ride Starts Here.</h2>
<p style={{color:'#68737D'}}>Experience a smarter way to move with E-RIDE PH.</p>
<div style={{background:'#FEF9C3',padding:20,borderRadius:16,marginTop:16}}><h3 style={{margin:0}}>🔥 Early Bird — ₱9,999 Only</h3><p>1 city license • Passenger + Driver demo • 1 month support</p><b>G Cash: 09677185339 — Exequiel Ian Raymond Bas</b></div>
</section>

{/* FOOTER */}
<footer style={{background:'#101418',color:'#fff',padding:'32px 20px',textAlign:'center'}}>
<b style={{fontSize:20}}>⚡ E-RIDE <span style={{color:'#20E890'}}>PH</span></b>
<p style={{color:'#94A3B8',fontSize:13}}>About Us • Services • Become a Driver • Safety • Contact Us • Privacy Policy • Terms and Conditions</p>
<p style={{color:'#94A3B8',fontSize:13}}>Facebook • Instagram • TikTok</p>
<p style={{color:'#94A3B8',fontSize:13}}>Founder & CEO: Exequiel Ian Raymond Bas • exequiel.bas@eride.ph • Cagayan de Oro</p>
<p style={{color:'#68737D',fontSize:12}}>© 2026 E-RIDE PH — Ride Smart. Ride Electric. Ride Green.</p>
</footer>
</main>
)
             }
