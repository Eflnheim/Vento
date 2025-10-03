import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, PageProps } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useRoute } from 'ziggy-js';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from '@/components/ui/button';
import FlashMessage from '@/components/helper/flash-message';
import EditButton from '@/components/custom-components/edit-btn';
import DeleteButton from '@/components/custom-components/delete-btn';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Categories',
        href: '/category/index',
    },
];

export default function CategoryIndex() {

    const route = useRoute();

    const { categories, flash } = usePage().props as unknown as PageProps;

    const {processing, delete: destroy} = useForm();

    const handleDelete = (id : number) => {
        if(confirm('Are you sure you want to delete this item?')){
            destroy(route('category.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Category"/>
            <div className='m-4'> 
                <Link href={route('category.create')}><Button>Add a New Category</Button></Link>
            </div>

            <FlashMessage message={flash?.message} />

            {categories.length > 0 ? (
                <div className="m-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Code</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {categories.map((category) => (
                                <TableRow key={category.id}>
                                    <TableCell>{category.name}</TableCell>
                                    <TableCell>{category.code}</TableCell>
                                    <TableCell className="text-center space-x-2">
                                        <EditButton routeName='category.edit' id={category.id} />
                                        <DeleteButton onClick={() => handleDelete(category.id)} disabled={processing} />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            ) : (
                <div className='mx-4'>No category found.</div>
            )}
        </AppLayout>
    );
}
