import Image from "next/image";

interface PrizeForm {
    id: number;
    prize: string;
    curent: boolean;
}

interface cardProps {
    prize: PrizeForm;
    children: React.ReactNode;
}

function PrizeCard({prize, children}: cardProps)
{
    const cardType = {
        safe: "/game/assets/buttons/Btn_V20.png",
        current: "/game/assets/buttons/Btn_V06.png",
        normal: "/game/assets/buttons/Btn_V19.png",
    }
    function getCardType()
    {
        if ((prize.id === 1 || prize.id % 5 === 0) && !prize.curent)
            return cardType.safe;
        if (prize.curent)
            return cardType.current;
        return (cardType.normal);
    }
    return (
        <div className="relative shrink-0 w-28 sm:w-29 md:w-33 lg:w-40 min-h-0">
            <Image
                src={`${getCardType()}`}
                width={366}
                height={67}
                alt="current prize card"
                className="h-full w-full"
            ></Image>
            <div className="absolute bottom-1/2 translate-y-1/2 p-2">
                {children}
            </div>
        </div>
    )
}

function Prizes() {
    const prizes: PrizeForm[] = [
        { id: 15, prize: "1,000,000$", curent: false },
        { id: 14, prize: "300,000$", curent: false },
        { id: 13, prize: "150,000$", curent: false },
        { id: 12, prize: "72,000$", curent: false },
        { id: 11, prize: "36,000$", curent: false },
        { id: 10, prize: "24,000$", curent: false },
        { id: 9, prize: "12,000$", curent: false },
        { id: 8, prize: "8,000$", curent: false },
        { id: 7, prize: "4,000$", curent: false },
        { id: 6, prize: "2,000$", curent: false },
        { id: 5, prize: "1,000$", curent: false },
        { id: 4, prize: "500$", curent: false },
        { id: 3, prize: "300$", curent: false },
        { id: 2, prize: "200$", curent: false },
        { id: 1, prize: "100$", curent: true },
        /*
*/
    ];

    return (
        <ol className="flex h-full w-full flex-col justify-center">
            {prizes.map((prize) => (
                <li
                    key={prize.id}
                    className={`flex min-h-0 flex-1 items-center gap-2`}
                >
                    <PrizeCard prize={prize}>
                        <span className="text-right font-extrabold">{prize.prize}</span>
                    </PrizeCard>
                </li>
            ))}
        </ol>
    );
}

export default function NavRight() {
    return (
        <div className="relative w-33 shrink-0 sm:w-36 md:w-40 lg:w-48 translate-y-[-10%] md:translate-y-[0%]">
            <Image
                src="/game/assets/cards/BarWindow.png"
                width={194}
                height={610}
                loading="eager"
                alt="Panneau des récompenses"
                className="block h-auto w-full"
            />
            <div className="absolute top-1/2 left-1/2 h-[90%] w-[85%] -translate-x-1/2 -translate-y-1/2">
                <Prizes />
            </div>
        </div>
    );
}
