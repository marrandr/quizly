import { Button } from "@/components/ui/button";
import Image from "next/image";

function JockerButton({type, width, height} : {type: number; width: number; height: number}) {
    if (type < 0 || type > 3)
    {
        return (
            <Button />
        );
    }
    console.log(`"/game/assets/buttons/Jocker_0${type.toString()}.png"`)
    return (
        <Button
            variant="secondary"
            className="grid w-auto h-fit bg-transparent p-0 scale-70 md:scale-100 hover:scale-105 hover:bg-transparent"
        >
            <Image
                src={`/game/assets/buttons/Btn_Jocker_0${type.toString()}.png`}
                width={width}
                height={height}
                alt=""
                loading="eager"
                className="object-contain"
            />
        </Button>
   );
}

export default function Jockers() {
    return (
        //Jokers
        <div className="grid grid-rows-2 w-[30%] md:w-[30%]">
            <div className="flex flex-row items-center justify-center translate-y-[10%] hover:z-2 origin-center rotate-45">
                <JockerButton type={2} width={78} height={78}/>
            </div>
            <div className="flex justify-around translate-y-[-30%] md:translate-y-[-10.5%]">
                <div className="origin-center rotate-45">
                    <JockerButton type={1} width={78} height={78}/>
                </div>
                <div className="origin-center rotate-45">
                    <JockerButton type={3} width={78} height={78}/>
                </div>
            </div>
        </div>
    );
}
