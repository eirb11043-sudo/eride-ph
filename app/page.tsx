"use client";
import { useState } from "react";
const URL = "https://tpweuhaaacesvmsqwekj.supabase.co";
const KEY = "sb_publishable_sddXMekyJeOScu0pcmgk0A_Py7O4-Kt";
const heroImg="https://raw.githubusercontent.com/eirb11043-sudo/eride-ph/main/Meta_AI_AQMykHSzVFRBRHBathIvhEseXEGGb-S0E9OLkj8FgdqE2mh27NV9WKM6E3NOSSmi_T8ym4bEsQpxQRfMwMcS7EPE_20261201_094531.jpg";
export default function Home(){
const [pickup,setPickup]=useState("");
const [dropoff,setDropoff]=useState("");
const [ride,setRide]=useState("E-Moto Standard — ₱49");
const [name,setName]=useState("");
const [phone,setPhone]=useState("");
const [done,setDone]=useState(false);
async function submit(){
if(!pickup||!dropoff||!name||!phone){alert("Palihug complete tanan fields");return;}
const res=await fetch(URL+"/rest/v1/bookings",{method:"POST",headers:{"apikey":KEY,"Authorization":"Bearer "+KEY,"Content-Type":"application/json","Prefer":"return=representation"},body:JSON.stringify([{pickup,dropoff,ride,name,phone,fare:ride,status:"pending"}])});
if(res.ok){setDone(true);}else{alert("Error, try again");}};
return (
<main style={{fontFamily:'system-ui',margin:0,background:'#FFFFFF',color:'#101418'}}>
<div style={{background:'#101418',padding:'14px 20px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><b style={{fontSize:22,color:'#fff'}}>⚡ E-RIDE <span style={{color:'#20E890'}}>PH</span></b><span style={{background:'#20E890',color:'#101418',padding:'6px 14px',borderRadius:20,fontWeight:'bold',fontSize:12}}>● LIVE • CDO</span></div>
<img src={heroImg} alt="E-RIDE PH" style={{width:'100%',height:'auto',maxHeight:520,objectFit:'contain',background:'#000',display:'block',margin:'0 auto'}} />
<div style={{maxWidth:700,margin:'0 auto',padding:'24px 20px',textAlign:'center'}}>
<p style={{color:'#20E890',fontWeight:'bold',letterSpacing:3,fontSize:12}}>RIDE SMART • RIDE ELECTRIC • RIDE GREEN</p>
<h1 style={{fontSize:40,lineHeight:1.05,margin:'12px 0'}}>THE FUTURE OF<br/>RIDING IS <span style={{color:'#20E890'}}>ELECTRIC.</span></h1>
<p style={{fontSize:17,color:'#68737D'}}>Move smarter, travel greener, and experience convenient electric rides with E-RIDE PH.</p>
</div>
<div style={{maxWidth:700,margin:'0 auto',padding:'0 20px 20px'}}>
<h2 style={{fontSize:26}}>📍 Book a Ride — CDO Pilot</h2>
{done ? (<div style={{background:'#DCFCE7',padding:20,borderRadius:14}}><h3>✅ Booking Received!</h3><p>Salamat {name}! {pickup} → {dropoff} ({ride}) na-save na.</p><p>Pay via G Cash: 09677185339<br/>Exequiel Ian Raymond Bas</p></div>) : (<div>
<label>Your Name<br/><input value={name} onChange={e=>setName(e.target.value)} placeholder="Ex: Juan Dela Cruz" style={{width:'100%',padding:14,marginTop:6,borderRadius:10,border:'1px solid #ddd'}} /></label><br/><br/>
<label>Phone Number<br/><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Ex: 09123456789" style={{width:'100%',padding:14,marginTop:6,borderRadius:10,border:'1px solid #ddd'}} /></label><br/><br/>
<label>Pickup<br/><input value={pickup} onChange={e=>setPickup(e.target.value)} placeholder="Divisoria, CDO" style={{width:'100%',padding:14,marginTop:6,borderRadius:10,border:'1px solid #ddd'}} /></label><br/><br/>
<label>Drop-off<br/><input value={dropoff} onChange={e=>setDropoff(e.target.value)} placeholder="USTP, CDO" style={{width:'100%',padding:14,marginTop:6,borderRadius:10,border:'1px solid #ddd'}} /></label><br/><br/>
<label>Choose Ride<br/><select value={ride} onChange={e=>setRide(e.target.value)} style={{width:'100%',padding:14,borderRadius:10}}><option>E-Scooter Eco — ₱39</option><option>E-Moto Standard — ₱49</option><option>E-Moto Premium — ₱69</option></select></label><br/><br/>
<div style={{background:'#FEF9C3',padding:16,borderRadius:12}}><b>Pay via G Cash: 09677185339</b><br/>Exequiel Ian Raymond Bas</div><br/>
<button onClick={submit} style={{background:'#20E890',color:'#101418',padding:'16px',width:'100%',border:'none',borderRadius:12,fontWeight:'bold',fontSize:16}}>✅ Confirm Booking → Save to Database</button>
</div>)}
</div>
<div style={{maxWidth:700,margin:'0 auto',padding:'0 20px 20px'}}>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:12}}>
<div style={{background:'#F3F5F4',padding:16,borderRadius:14}}><b>🛵 E-Scooter Eco — ₱39</b><p style={{color:'#68737D',margin:'6px 0 0'}}>Short trips</p></div>
<div style={{background:'#123C32',color:'#fff',padding:16,borderRadius:14}}><b>🏍️ E-Moto Standard — ₱49</b><p style={{color:'#CBD5E1',margin:'6px 0 0'}}>Most Popular</p></div>
<div style={{background:'#FEF9C3',padding:16,borderRadius:14}}><b>🔥 Early Bird — ₱9,999</b><p style={{margin:'6px 0 0'}}>1 city license • G Cash: 09677185339</p></div>
</div>
</div>
<footer style={{background:'#101418',color:'#fff',padding:'24px 20px',textAlign:'center'}}><b>⚡ E-RIDE <span style={{color:'#20E890'}}>PH</span></b><p style={{color:'#94A3B8',fontSize:13}}>Founder & CEO: Exequiel Ian Raymond Bas • exequiel.bas@eride.ph • Cagayan de Oro</p><p style={{color:'#68737D',fontSize:12}}>© 2026 E-RIDE PH — Ride Smart. Ride Electric. Ride Green.</p></footer>
</main>
)
  }
