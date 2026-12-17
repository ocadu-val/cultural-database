"use client";

import * as React from "react";
import { format, parse } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

// import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group";

interface DatePickerProps {
  value?: Date | null;
  onChange: (date: Date | undefined) => void;
  placeholder?: string;
  className?: string;
  id?: string;
}

function formatDate(date: Date | null | undefined) {
  if (!date) {
    return "";
  }
  return format(date, "dd-MM-yyyy");
}

function parseDate(date: string) {
  return parse(date, "dd-MM-yyyy", new Date());
}

function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

export function DatePicker({ value, onChange, placeholder = "Pick a date", className, id }: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [month, setMonth] = React.useState<Date | undefined>(value ?? undefined);
  const [textDate, setTextDate] = React.useState(formatDate(value));

  return (
    <InputGroup className={className}>
      <InputGroupInput
        id="date-required"
        value={textDate}
        placeholder={placeholder}
        onChange={(e) => {
          const date = parseDate(e.target.value);
          setTextDate(e.target.value);
          if (isValidDate(date)) {
            onChange(date);
            setMonth(date);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        }}
      />
      <InputGroupAddon align="inline-end">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger render={<InputGroupButton id={id} variant="ghost" size="icon-xs" data-empty={!value} />}>
            <CalendarIcon />
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0" align="end" alignOffset={-8} sideOffset={10}>
            <Calendar mode="single" selected={value ?? undefined} onSelect={onChange} month={month} onMonthChange={setMonth} />
          </PopoverContent>
        </Popover>
      </InputGroupAddon>
    </InputGroup>
  );
}
