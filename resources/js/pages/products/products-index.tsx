import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, PageProps } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useRoute } from 'ziggy-js';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import FlashMessage from '@/components/helper/flash-message';
import EditButton from '@/components/custom-components/edit-btn';
import DeleteButton from '@/components/custom-components/delete-btn';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products/index',
    }
];

export default function ProductsIndex() {

    const route = useRoute();

    const { products, flash } = usePage().props as unknown as PageProps;

    const {processing, delete: destroy} = useForm();

    const handleDelete = (id : number) => {
        if(confirm('Are you sure you want to delete this item?')){
            destroy(route('products.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products"/>
            <div className='m-4'> 
                <Link href={route('products.create')}><Button>Add a New Product</Button></Link>
            </div>

            <FlashMessage message={flash?.message} />

            {products.length > 0 ? (
                <div className="m-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>SKU</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Unit</TableHead>
                                <TableHead>Stock</TableHead>
                                <TableHead>Minimum Stock</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell className="font-medium">{product.sku}</TableCell>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>{product.category.name}</TableCell>
                                    <TableCell>{product.unit}</TableCell>
                                    <TableCell>{product.stock}</TableCell>
                                    <TableCell>{product.min_stock}</TableCell>
                                    <TableCell className="text-center space-x-2">
                                        <EditButton routeName='products.edit' id={product.id} />
                                        <DeleteButton onClick={() => handleDelete(product.id)} disabled={processing}/>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            ) : (
                <div className="mx-4">No products found.</div>
            )}
        </AppLayout>
    );
}
