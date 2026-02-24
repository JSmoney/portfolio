import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cn } from "../../../utils/cn";

const Switch = React.forwardRef(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    ref={ref}
    data-slot="switch"
    className={cn(
      // --- 8-bit frame ---
      "relative inline-flex h-6 w-11 shrink-0 items-center",
      "cursor-pointer select-none",
      "border-2 border-black bg-white p-0.5",
      "shadow-[2px_2px_0_0_#000]",
      "outline-none",

      // focus
      "focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2",
      "disabled:cursor-not-allowed disabled:opacity-50",

      className
    )}
    {...props}
  >
    <SwitchPrimitives.Thumb
      data-slot="switch-thumb"
      className={cn(
        // --- chunky pixel thumb ---
        "pointer-events-none block h-4 w-4",
        "border-2 border-black bg-white",
        "shadow-[2px_2px_0_0_#000]",
        "transition-transform",

        // move left/right
        "data-[state=unchecked]:translate-x-0",
        "data-[state=checked]:translate-x-5"
      )}
    />

    {/* optional “pixel frame” edges (gives that inset border look) */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 border-x-4 -mx-1 border-black"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 border-y-4 -my-1 border-black"
    />
  </SwitchPrimitives.Root>
));

Switch.displayName = "Switch";
export { Switch };
