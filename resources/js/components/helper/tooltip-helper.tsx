import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { CircleQuestionMark } from 'lucide-react';

interface TooltipHelperProps {
  text: string
}

export default function TooltipHelper ({ text } : TooltipHelperProps) {

    return (
    <Tooltip>
        <TooltipTrigger asChild>
            <CircleQuestionMark className="h-4 w-4" />
        </TooltipTrigger>
        <TooltipContent>
            <p>{text}</p>
        </TooltipContent>
    </Tooltip>
    )
  
}