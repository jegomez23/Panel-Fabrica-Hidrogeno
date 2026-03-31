"use client"
import { useState } from "react"
import Tiempo from "./Tiempo"
export default function TanqueH2({nombreTanque}){
    const [presion, setPresion]= useState(0)
    return (
        <div>
            
        <div className=" flex flex-col gap-10 bg-slate-900 border-2 mt-10 border-slate-800 p-6 rounded-2xl shadow-xl hover:border-emerald-500/50 transition-colors w-full max-w-xs  transition-all hover:shadow-2xl hover:scale-105">
    
  <h1 className={`text-center text-3xl transition-all ${presion > 700 ? 'text-red-600 animate-pulse' : 'text-green-500'}`}>
  {nombreTanque}
</h1>
<div className="flex gap-4 justify-center items-center">
<h1 className={`text-5xl font-extrabold transition-all ${presion > 700 ? 'text-red-600 animate-pulse' : 'text-white'}`}>
  {presion}
</h1>
<h1 className="text-emerald-500">bars</h1>
</div>

<button className=" bg-slate-500 text-white rounded-4xl p-4 font-black hover:border-2 hover:border-green-500 active:bg-green-500 active:text-black" onClick={()=> setPresion( presion +50)} >AUMENTAR PRESION</button>
        </div>
        </div>
    )
}