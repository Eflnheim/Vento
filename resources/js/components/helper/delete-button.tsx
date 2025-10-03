import { useForm } from "@inertiajs/react";
import { useRoute } from "ziggy-js";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";

interface DeleteButtonProps {
    id: number,
    title?: string,
    description?: string;
    disabled?: boolean
}

export default function DeleteButton({
    id,
    title = "Are you sure?",
    description = "This action cannot be undone. The item will be permanently deleted",
    disabled = false,
} : DeleteButtonProps) {
    const route = useRoute();
    const { processing, delete: destroy} = useForm();

    const handleDelete = () => {
        destroy(route('products.destroy', id))
    };

    return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          className="bg-red-500 hover:bg-red-700"
          disabled={processing || disabled}>
          Delete
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} disabled={processing}>
            {processing ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    );
};
