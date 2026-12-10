import { Card, CardContent } from "@/components/ui/card";

export default function QuestionCard() {
  return (
    <Card className="absolute top-[67%] w-[30%] left-1/2 -translate-x-1/2">
      <CardContent>
        <p className="text-[8px] md:text-[14px] text-center">
          Neque porro quisquam est qui dolorem ipsum quia dolor sit amet,
          consectetur, adipisci velit...?
        </p>
      </CardContent>
    </Card>
  );
}
