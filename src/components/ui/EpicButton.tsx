"use client";
import { Button, ButtonProps } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface EpicButtonProps extends ButtonProps {
  children: React.ReactNode;
}

export function EpicButton({ children, className, ...props }: EpicButtonProps) {
  return (
    <Button 
      variant="epicBlue"
      className={cn("group font-semibold hover:-translate-y-1 transition-all duration-300 h-auto p-1.5 pr-6 inline-flex", className)}
      {...props}
    >
      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white shrink-0 group-hover:scale-110 transition-transform duration-300">
        <ArrowUpRight className="w-5 h-5 text-[#0041c1] stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
      </div>
      <span className="ml-[10px] whitespace-nowrap">{children}</span>
    </Button>
  );
}
