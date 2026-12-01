"use client";
import { useState } from "react";
const URL = "https://tpweuhaaacesvmsqwekj.supabase.co";
const KEY = "sb_publishable_sddXMekyJeOScu0pcmgk0A_Py7O4-Kt";
export default function Booking(){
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
if(done){return (<main style={{fontFamily:'system-ui',padding:24,maxWidth:600,margin:'0 auto',textAlign:'center'}}><h1>✅ Booking Received!</h1><p>Salamat {name}! Ang imong booking {pickup} → {dropoff} ({ride}) kay na-save na.</p><p>Pay via G Cash: 09677185339<br/>Exequiel Ian Raymond Bas</p><p>Mo-contact mi nimo sa {phone} para i-confirm ang driver.</p><a href="/" style={{background:'#101418',color:'#fff',padding:'16px',display:'block',textAlign:'center',borderRadius:12,textDecoration:'none',fontWeight:'bold'}}>← Back to Home</a></main>);}
return (
<main style={{fontFamily:'system-ui',padding:24,maxWidth:600,margin:'0 auto'}}>
<h1>📍 Book a Ride — E-RIDE PH</h1>
<p>CDO Pilot • Professional Booking System • Real Database</p>
<label>Your Name<br/><input value={name} onChange={e=>setName(e.target.value)} placeholder="Ex: Juan Dela Cruz" style={{width:'100%',padding:14,marginTop:6}} /></label><br/><br/>
<label>Phone Number<br/><input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Ex: 09123456789" style={{width:'100%',padding:14,marginTop:6}} /></label><br/><br/>
<label>Pickup<br/><input value={pickup} onChange={e=>setPickup(e.target.value)} placeholder="Divisoria, CDO" style={{width:'100%',padding:14,marginTop:6}} /></label><br/><br/>
<label>Drop-off<br/><input value={dropoff} onChange={e=>setDropoff(e.target.value)} placeholder="USTP, CDO" style={{width:'100%',padding:14,marginTop:6}} /></label><br/><br/>
<label>Choose Ride<br/><select value={ride} onChange={e=>setRide(e.target.value)} style={{width:'100%',padding:14}}><option>E-Scooter Eco — ₱39</option><option>E-Moto Standard — ₱49</option><option>E-Moto Premium — ₱69</option></select></label><br/><br/>
<div style={{background:'#FEF9C3',padding:16,borderRadius:12}}><b>Pay via G Cash: 09677185339</b><br/>Exequiel Ian Raymond Bas</div><br/>
<button onClick={submit} style={{background:'#20E890',color:'#101418',padding:'16px',width:'100%',border:'none',borderRadius:12,fontWeight:'bold',fontSize:16}}>✅ Confirm Booking → Save to Database</button><br/><br/>
<a href="/admin" style={{background:'#101418',color:'#fff',padding:'16px',display:'block',textAlign:'center',borderRadius:12,textDecoration:'none',fontWeight:'bold'}}>📊 View Admin Bookings</a><br/>
<a href="/" style={{color:'#101418',display:'block',textAlign:'center'}}>← Back to Home</a>
</main>
)
}
