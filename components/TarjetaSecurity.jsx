export default function TarjetaSecurity () {
    return (
          <div className="w-full max-w-2xl bg-[#0f172a] border border-slate-800 rounded-xl p-8 shadow-2xl shadow-green-500  transition-all hover:shadow-2xl hover:scale-105">
      {/* Encabezado Principal */}
      <div className="mb-8 border-b border-slate-800 pb-6">
        <h2 className="text-3xl font-semibold text-white">Panel de Seguridad</h2>
        <p className="text-slate-500 mt-1">Resumen general del estado operativo</p>
      </div>

      {/* Grid de Contenido */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Columna Izquierda */}
        <div className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2">Estado</label>
            <p className="text-lg text-slate-200">● Inspección de equipos</p>
          </div>
          
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2">Prioridad</label>
            <p className="text-lg text-slate-200">● Nivel de alerta</p>
          </div>
        </div>

        {/* Columna Derecha (Cosas añadidas) */}
        <div className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2">Protocolo Activo</label>
            <p className="text-lg text-blue-400">Estándar ISO-27001</p>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-slate-500 font-bold mb-2">Próxima Evaluación</label>
            <p className="text-lg text-slate-200">12 de Octubre, 2027</p>
          </div>
        </div>

      </div>

      {/* Pie de tarjeta sencillo */}
      <div className="mt-10 pt-6 border-t border-slate-800 flex justify-between items-center">
        <span className="flex items-center text-sm text-emerald-500">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse mr-2"></span>
          Sistemas en línea
        </span>
        <button className="text-sm text-slate-400 hover:text-white transition-colors">
          Ver reporte detallado →
        </button>
      </div>
    </div>
    )
}