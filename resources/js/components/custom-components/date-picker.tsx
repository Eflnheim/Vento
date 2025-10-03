import * as React from "react"
import { format, parseISO } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ChevronDownIcon } from 'lucide-react';

type DatePickerProps = {
    value?: string;
    onChange: (value: string) => void;
    defaultToday?: boolean;
};

export default function DatePicker({ value, onChange, defaultToday = true} : DatePickerProps){

    const today = new Date();

    const initialDate = React.useMemo(() => {
        if (value) {
            try {
                return parseISO(value);
            } catch (e) {
                return defaultToday ? today : undefined;
            }
        }
        return defaultToday ? today : undefined;
    }, [value, defaultToday]);

    React.useEffect(() => {
        if (value) {
            try {
                const parsed = parseISO(value);
                setDate(parsed);
            } catch (e) {
                // ignore
            }
        }
    }, [value]);

    const handleSelect = (selectedDate?: Date) => {
        if (!selectedDate) return;
        setDate(selectedDate);
        onChange(format(selectedDate, "yyyy-MM-dd"));
        setOpen(false);
    };

    const [open, setOpen] = React.useState(false)
    const [date, setDate] = React.useState<Date | undefined>(today)

    return (
        <>
            <Label htmlFor="date">
                Transaction Date
            </Label>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    id="date"
                    className="w-full justify-between font-normal">
                    {value || (date ? date.toLocaleDateString() : "Select date")}
                    <ChevronDownIcon />
                </Button>
                </PopoverTrigger>
                <PopoverContent className="p-0 min-w-3xs" align="start">
                <Calendar
                    className="w-full"
                    mode="single"
                    selected={date}
                    captionLayout="dropdown"
                    onSelect={handleSelect}
                />
                </PopoverContent>
            </Popover>
        </>

    )
}