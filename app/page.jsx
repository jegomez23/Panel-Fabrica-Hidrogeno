import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center flex flex-col items-center  p-8">
      {/* Corregido: h-[450px] y w-[800px] para dar un tamaño real */}
      <div className="relative h-140 w-full max-w-270 rounded-3xl overflow-hidden shadow-2xl shadow-green-500">
        <Image
          src="https://www.lavozdepuertollano.es/images/contenidos/La_planta_de_hidrogeno_verde_de_Puertollano_estara_plenamente_operativa_en_marzo_34598_0_1676026523.jpg"
          alt="Planta Hidrógeno Puertollano"
          fill
          className="object-cover" // Quitamos el p-14 para que la imagen llene el espacio
          priority
        />
      </div>
      
      <h1 className="text-5xl font-black mt-18 text-white">
        Bienvenido al Centro de Control H2
      </h1>
      
      <p className="text-xl  max-w-3xl mt-6 leading-relaxed text-slate-500 ">
        Sistema de monitorización centralizado. Controle el flujo de producción, 
        verifique la integridad de las celdas de combustible y gestione las 
        alertas críticas de seguridad desde un solo lugar.
      </p>
    </div>
  );
}