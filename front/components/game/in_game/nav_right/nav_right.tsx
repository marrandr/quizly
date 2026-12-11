import Image from "next/image";

interface PrizeForm {
    id: number;
    prize: string;
    curent: boolean;
}

function Prizes() {
    const prizes: PrizeForm[] = [
        { id: 15, prize: "1,000,000 $", curent: false },
        { id: 14, prize: "300,000 $", curent: false},
        { id: 13, prize: "150,000 $", curent: false},
        { id: 12, prize: "72,000 $", curent: false},
        { id: 11, prize: "36,000 $", curent: false},
        { id: 10, prize: "24,000 $", curent: false},
        { id: 9, prize: "12,000 $", curent: false},
        { id: 8, prize: "8,000 $", curent: false},
        { id: 7, prize: "4,000 $",curent: false },
        { id: 6, prize: "2,000 $", curent: false},
        { id: 5, prize: "1,000 $", curent: false},
        { id: 4, prize: "500 $", curent: false},
        { id: 3, prize: "300 $", curent: false},
        { id: 2, prize: "200 $", curent: false},
        { id: 1, prize: "100 $", curent: true},
    ];

    const prizeColor = (prize: PrizeForm) => {
        if (prize.curent)
            return "bg-green-500";
        if (prize.id % 5 === 0 || prize.id === 1)
            return "bg-blue-500";
        return "bg-yellow-500";
    }
    return (
        <ol className="flex h-full w-full flex-col justify-center">
            {prizes.map(({ id, prize, curent}) => (
                <li
                    key={id}
                    className={`flex min-h-0 flex-1 items-center justify-between gap-1.5 w-fit h-fit rounded-xl px-2 border-b border-sky-200/20 text-[9px] leading-none font-extrabold text-white last:border-0 sm:text-xs ${prizeColor({ id, prize, curent })}`}
                >
                    <span className="text-right">{prize}</span>
                </li>
            ))}
        </ol>
    );
}

export default function NavRight() {
    return (
        <div className="relative w-28 shrink-0 sm:w-36 md:w-40 lg:w-48">
            <Image
                src="/game/assets/cards/card2.png"
                width={194}
                height={610}
                alt="Panneau des récompenses"
                className="block h-auto w-full"
            />
            <div className="absolute top-1/2 left-1/2 h-[90%] w-[80%] -translate-x-1/2 -translate-y-1/2">
                <Prizes />
            </div>
        </div>
    );
}
