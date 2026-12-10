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
      <p className="absolute bottom-[35%] left-[10%] h-[60%] w-[80%] overflow-hidden text-center text-xs leading-tight text-gray-900 sm:text-sm">
        Neque porro quisquam est qui dolorem ipsum quia dolor sit amet,
        consectetur, adipisci velit...
      </p>
    </div>
  );
}
