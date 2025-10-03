import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, PageProps } from '@/types';;
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useRoute } from 'ziggy-js';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import FlashMessage from '@/components/helper/flash-message';
import EditButton from '@/components/custom-components/edit-btn';
import DeleteButton from '@/components/custom-components/delete-btn';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Stock-Out Record',
        href: '/stock-out/index',
    },
];

export default function StockOutIndexc() {

    const route = useRoute();

    const { stock_outs, flash } = usePage().props as unknown as PageProps;

    const {processing, delete: destroy} = useForm();

    const handleDelete = (id : number) => {
        if(confirm('Are you sure you want to delete this item?')){
            destroy(route('stock-out.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Stock-Out Records"/>
            <div className='m-4'> 
                <Link href={route('stock-out.create')}><Button>Add a New Record</Button></Link>
            </div>

            <FlashMessage message={flash?.message} />

            {stock_outs.length > 0 ? (
                <div className="m-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Transaction Code</TableHead>
                                <TableHead>Product Name</TableHead>
                                <TableHead>Customer</TableHead>
                                <TableHead>Quantity</TableHead>
                                <TableHead>Transaction Date</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {stock_outs.map((stock_out) => (
                                <TableRow key={stock_out.id}>
                                    <TableCell>{stock_out.transaction_code}</TableCell>
                                    <TableCell>{stock_out.product.name}</TableCell>
                                    <TableCell>{stock_out.customer.customer_name}</TableCell>
                                    <TableCell>{stock_out.quantity}</TableCell>
                                    <TableCell>{stock_out.transaction_date}</TableCell>
                                    <TableCell className="text-center space-x-2">
                                        <EditButton routeName='stock-out.edit' id={stock_out.id} />
                                        <DeleteButton onClick={() => handleDelete(stock_out.id)} disabled={processing} />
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
