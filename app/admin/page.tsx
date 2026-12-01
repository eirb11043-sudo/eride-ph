"use client";
import { useEffect, useState } from "react";
const URL = "https://tpweuhaaacesvmsqwekj.supabase.co";
const KEY = "sb_publishable_sddXMekyJeOScu0pcmgk0A_Py7O4-Kt";
export default function Admin(){
const [list,setList]=useState([]);
useEffect(()=>{fetch(URL+"/rest/v1/bookings?select=*&order=created_at.desc",{headers:{"apikey":KEY,"Authorization":"Bearer "+KEY}}).then(r=>r.json()).then(setList);},[]);
return (<main style={{fontFamily:'system-ui',padding:20,maxWidth:700,margin:'0 auto'}}><h1>📊 E-RIDE PH — Admin Bookings</h1><p>Total: {list.length} bookings</p>{list.map((b,i)=>(<div key={i} style={{border:'1px solid #eee',padding:16,borderRadius:14,marginBottom:12}}><b>{b.name} • {b.phone}</b><p>{b.pickup} → {b.dropoff}<br/>{b.ride} • Status: {b.status}</p><p style={{fontSize:12,color:'#68737D'}}>{b.created_at}</p></div>))}<a href="/" style={{background:'#101418',color:'#fff',padding:'14px',display:'block',textAlign:'center',borderRadius:12,textDecoration:'none'}}>← Back to Home</a></main>);}
}
