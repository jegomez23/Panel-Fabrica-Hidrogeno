import TanqueH2 from "@/components/TanqueH2";
import Image from "next/image";
import Tiempo from "@/components/Tiempo";
export default function Lineah2() {
    return (
     <div>
        <div className="flex flex-col gap-10 justify-center">
            <Tiempo/> 
            <div className="flex gap-10 justify-center">
        <TanqueH2 nombreTanque={"Tanque Alfa"}/>
                <TanqueH2 nombreTanque={"Tanque Beta"}/>
        <TanqueH2 nombreTanque={"Tanque Jhonda"}/>
        </div>
</div>
     </div>
    );
}