"use client"
import { useEffect, useState } from "react"

export default function Tiempo() {

    const [datosTiempo, setDatosTiempo] = useState({})

    useEffect(() => {
        async function llamarAElTiempo() {
            const lat = 5.0675 // Latitud de Vitoria
            const lon = -75.51 // Longitud
            const apiKey = "8f648d12465495591205475ad0084898"
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

            const respuesta = await fetch(url)
            const datos = await respuesta.json()
            console.log(datos)
            setDatosTiempo(datos)
        }

        llamarAElTiempo()
    }, [])



   return (
    <div className="w-full">
        {datosTiempo.main ? (
            <div className="lg:flex-row flex flex-col gap-6 bg-gradient-to-br from-sky-950/50 to-green-500 text-white shadow-lg p-3 flex justify-around items-center  rounded-4xl m-6">
                <h1 className="font-semibold text-2xl text-center">
                    El tiempo en {datosTiempo.name} es de {datosTiempo.main.temp}ºC ☁️
                </h1>
                <h1 className="font-semibold bg-slate-900/70 p-3 rounded-4xl text-center">
                    {datosTiempo.weather[0].description}
                </h1>
                
                {/* Lógica de Humedad y Aviso */}
                <div className="text-center">
                    <h1 className="font-semibold">Humedad: {datosTiempo.main.humidity} %</h1>
                    {datosTiempo.main.humidity > 80 && (
                        <p className="text-red-500 bg-slate-800 rounded-4xl p-2 text-xs font-bold animate-pulse mt-1">
                            Ambiente demasiado húmedo para pruebas
                        </p>
                    )}
                </div>

                <h1 className="font-semibold">Presion: {datosTiempo.main.pressure} hPa</h1>
            </div>
        ) : (
            "Cargando..."
        )}
    </div>
)}