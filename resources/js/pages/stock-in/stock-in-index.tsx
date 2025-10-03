import AppLayout from '@/layouts/app-layout';
import { PageProps, type BreadcrumbItem } from '@/types';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useRoute } from 'ziggy-js';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import FlashMessage from '@/components/helper/flash-message';
import EditButton from '@/components/custom-components/edit-btn';
import DeleteButton from '@/components/custom-components/delete-btn';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Stock-In Record',
        href: '/stock-in/index',
    },
];

export default function StockInIndex() {

    const route = useRoute();

    const { stock_ins, flash } = usePage().props as unknown as PageProps;

    const {processing, delete: destroy} = useForm();

    const handleDelete = (id : number) => {
        if(confirm('Are you sure you want to delete this item?')){
            destroy(route('stock-in.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Stock-In Records"/>
            <div className='m-4'> 
                <Link href={route('stock-in.create')}><Button>Add a New Record</Button></Link>
            </div>

            <FlashMessage message={flash?.message} />

            {stock_ins.length > 0 ? (
                <div className="m-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Transaction Code</TableHead>
                                <TableHead>Product Name</TableHead>
                                <TableHead>Supplier</TableHead>
                                <TableHead>Quantity</TableHead>
                                <TableHead>Transaction Date</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {stock_ins.map((stock_in) => (
                                <TableRow key={stock_in.id}>
                                    <TableCell>{stock_in.transaction_code}</TableCell>
                                    <TableCell>{stock_in.product.name}</TableCell>
                                    <TableCell>{stock_in.supplier.supplier_name}</TableCell>
                                    <TableCell>{stock_in.quantity}</TableCell>
                                    <TableCell>{stock_in.transaction_date}</TableCell>
                                    <TableCell className="text-center space-x-2">
                                        <EditButton routeName='stock-in.edit' id={stock_in.id}/>
                                        <DeleteButton onClick={() => handleDelete(stock_in.id)} disabled={processing} />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            ) : (
                <div className="mx-4">No transactions found.</div>
            )}
        </AppLayout>
    );
}
