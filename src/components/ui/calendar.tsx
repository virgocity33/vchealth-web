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
        month_caption: "flex justify-center pt-1 relative items-center mb-4",
        caption_label: "text-sm font-black uppercase tracking-widest text-primary italic",
        nav: "space-x-1 flex items-center",
        button_previous: cn(
          buttonVariants({ variant: "outline" }),
          "h-8 w-8 bg-white/5 p-0 opacity-50 hover:opacity-100 border-white/10 rounded-lg transition-all absolute left-1 z-10"
        ),
        button_next: cn(
          buttonVariants({ variant: "outline" }),
          "h-8 w-8 bg-white/5 p-0 opacity-50 hover:opacity-100 border-white/10 rounded-lg transition-all absolute right-1 z-10"
        ),
        month_grid: "w-full border-collapse space-y-1",
        weekdays: "flex w-full mb-4",
        weekday: "text-muted-foreground w-full font-black text-[10px] uppercase tracking-[0.2em] text-center",
        week: "flex w-full mt-2",
        day: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 w-full aspect-square",
        day_button: cn(
          "h-full w-full p-0 flex items-center justify-center font-bold transition-all rounded-xl border border-transparent hover:bg-primary/20 hover:text-primary cursor-pointer"
        ),
        selected: "bg-primary text-background hover:bg-primary hover:text-background focus:bg-primary focus:text-background rounded-xl font-black italic shadow-[0_0_20px_rgba(var(--primary),0.4)]",
        today: "bg-white/5 text-primary border border-primary/20",
        outside: "day-outside text-muted-foreground/20 opacity-30 aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        disabled: "text-muted-foreground/10 opacity-30 cursor-not-allowed",
        range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ ...props }) => {
          if (props.orientation === 'left') return <ChevronLeft className="h-4 w-4" />
          return <ChevronRight className="h-4 w-4" />
        }
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
