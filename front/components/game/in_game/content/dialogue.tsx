import Image from "next/image";

export default function Dialogue() {
  return (
    <div className="absolute right-[50%] bottom-[88%] w-[125%]">
      <Image
        src="/game/assets/cards/dialogCard.png"
        width={258}
        height={226}
        alt="Dialogue du quizmaster"
        className="h-auto w-full"
      />
      <p className="absolute h-[50%] w-[80%] text-[14px] text-center left-[10%] bottom-[40%] z-10 text-gray-900 overflow-hidden">
        Neque porro quisquam est qui dolorem ipsum quia dolor sit amet,
        consectetur, adipisci velit...
      </p>
    </div>
  );
}
