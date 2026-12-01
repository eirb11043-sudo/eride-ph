export default function Booking(){
return (
<main style={{fontFamily:'system-ui',padding:24,maxWidth:600,margin:'0 auto'}}>
<h1>📍 Book a Ride — E-RIDE PH</h1>
<p>CDO Pilot • Safe • Electric</p>
<label>Pickup<br/><input placeholder="Example: Divisoria, CDO" style={{width:'100%',padding:14,marginTop:6}} /></label><br/><br/>
<label>Drop-off<br/><input placeholder="Example: USTP, CDO" style={{width:'100%',padding:14,marginTop:6}} /></label><br/><br/>
<label>Choose Ride<br/><select style={{width:'100%',padding:14}}><option>E-Scooter Eco — ₱39</option><option>E-Moto Standard — ₱49</option><option>E-Moto Premium — ₱69</option></select></label><br/><br/>
<div style={{background:'#fef9c3',padding:16,borderRadius:12}}><b>Pay via G Cash: 09677185339</b><br/>Exequiel Ian Raymond Bas<br/>Send screenshot after payment.</div><br/>
<a href="/" style={{background:'#00C853',color:'#000',padding:'16px',display:'block',textAlign:'center',borderRadius:12,textDecoration:'none',fontWeight:'bold'}}>← Back to Home</a>
</main>
)
}
