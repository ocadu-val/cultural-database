"use client";

import { useRouter } from "next/navigation";
import { Undo2 } from "lucide-react";
import { Button } from "../ui/button";

export function BackButton({ className }: { className?: string }) {
  const router = useRouter();

  const handleClick = () => {
    router.back();
  };

  return (
    <Button variant="outline" size="icon" onClick={handleClick} className={className}>
      <Undo2 />
    </Button>
  );
}
