import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode
}

/* receve question as child p*/
export default function QuestionCard({children }: CardProps) {
    return (
      <Card className="absolute top-[65%] md:top-[58%] left-1/2 w-[min(70%,20rem)] -translate-x-1/2">
            <CardContent>
                {children}
            </CardContent>
        </Card>
    );
}
