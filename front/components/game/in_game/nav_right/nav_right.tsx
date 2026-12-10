import Image from "next/image";
export default function NavRight() {
  return (
    <div className="w-28 shrink-0 sm:w-36 md:w-40 lg:w-48">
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
