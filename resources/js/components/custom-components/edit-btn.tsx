import { Button } from "@/components/ui/button";
import { Link } from "@inertiajs/react";
import { route } from "ziggy-js";

interface EditButtonProps{
    routeName: string;
    id?: number;
}

export default function EditButton( {routeName, id} : EditButtonProps) {

    return (
        <Button className='bg-slate-600 hover:bg-slate-700' asChild>
            <Link href={route(routeName, id)}>Edit</Link>
        </Button>
    )
}