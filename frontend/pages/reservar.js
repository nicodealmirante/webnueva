import {useState} from 'react';
export default function R(){
 const[f,setF]=useState({});
 const s=()=>fetch(process.env.NEXT_PUBLIC_API+'/turnos',{
  method:'POST',
  headers:{'Content-Type':'application/json'},
  body:JSON.stringify(f)
 });
 return <main style={{padding:40}}>
 <input placeholder='Nombre' onChange={e=>setF({...f,nombre:e.target.value})}/>
 <button onClick={s}>Confirmar</button>
 </main>
}
