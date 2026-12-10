import Image from "next/image";
export default function NavRight() {
  return (
    <div className="w-[150%] -translate-x-11">
      <Image
              src="/game/assets/cards/card2.png"
              width={194}
              height={610}
              alt="Dialogue du quizmaster"
              className="h-auto w-full"
            />
    </div>
  );
}
