"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

type TypingEffectProps = {
  text: string;
  speed?: number;
  className?: string;
};

export function TypingEffect({
  text,
  speed = 150,
  className,
}: TypingEffectProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  useEffect(() => {
    let ticker: NodeJS.Timeout;
    const handleTyping = () => {
      const fullText = text;
      setDisplayedText(
        fullText.substring(
          0,
          isDeleting ? displayedText.length - 1 : displayedText.length + 1
        )
      );

      if (!isDeleting && displayedText === fullText) {
        setTimeout(() => setIsDeleting(true), 3000);
      } else if (isDeleting && displayedText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    ticker = setTimeout(handleTyping, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(ticker);
  }, [displayedText, isDeleting, text, speed, loopNum]);

  return (
    <span className={cn(className)}>
      {displayedText}
      <span className="animate-ping">|</span>
    </span>
  );
}
