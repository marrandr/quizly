import Image from "next/image";
export default function NavRight() {
  return (
    <div className="md:w-[150%] md:-translate-x-1/2">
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
