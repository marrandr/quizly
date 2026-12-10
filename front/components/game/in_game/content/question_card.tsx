import { Card, CardContent } from "@/components/ui/card";

export default function QuestionCard() {
  return (
    <Card className="absolute top-[67%] left-1/2 w-[min(70%,22rem)] -translate-x-1/2">
      <CardContent>
        <p className="text-center text-sm sm:text-base">
          Neque porro quisquam est qui dolorem ipsum quia dolor sit amet,
          consectetur, adipisci velit...?
        </p>
      </CardContent>
    </Card>
  );
}
