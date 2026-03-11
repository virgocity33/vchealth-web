"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("w-full p-0", className)}
      classNames={{
        months: "flex flex-col space-y-4 w-full",
        month: "space-y-6 w-full",
        caption: "flex justify-center pt-1 relative items-center mb-4",
        caption_label: "text-sm font-black uppercase tracking-widest text-primary italic",
        nav: "space-x-1 flex items-center",
        nav_button: cn(
          buttonVariants({ variant: "outline" }),
          "h-8 w-8 bg-white/5 p-0 opacity-50 hover:opacity-100 border-white/10 rounded-lg transition-all"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex w-full mb-4",
        head_cell: "text-muted-foreground w-full font-black text-[10px] uppercase tracking-[0.2em] text-center",
        row: "flex w-full mt-2",
        cell: "relative p-0.5 text-center text-sm focus-within:relative focus-within:z-20 w-full aspect-square",
        day: cn(
          "h-full w-full p-0 flex items-center justify-center font-bold transition-all rounded-xl border border-transparent hover:bg-primary/20 hover:text-primary cursor-pointer"
        ),
        day_range_end: "day-range-end",
        day_selected: "bg-primary text-background hover:bg-primary hover:text-background focus:bg-primary focus:text-background rounded-xl font-black italic shadow-[0_0_20px_rgba(var(--primary),0.4)]",
        day_today: "bg-white/5 text-primary border border-primary/20",
        day_outside: "day-outside text-muted-foreground/20 opacity-30 aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        day_disabled: "text-muted-foreground/10 opacity-30 cursor-not-allowed",
        day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn("h-4 w-4", className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn("h-4 w-4", className)} {...props} />
        ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
