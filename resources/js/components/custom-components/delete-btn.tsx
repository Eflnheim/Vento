import { Button } from "@/components/ui/button";

interface DeleteButtonProps{
    onClick: () => void;
    disabled?: boolean;
}

export default function DeleteButton ({ onClick, disabled = false} : DeleteButtonProps) {
    return (
        <Button className="bg-red-500 hover:bg-red-700" onClick={onClick} disabled={disabled}>Delete</Button>
    )
}