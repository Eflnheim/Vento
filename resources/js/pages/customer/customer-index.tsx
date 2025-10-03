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
        title: 'Customers',
        href: '/customer/index',
    },
];

export default function CustomerIndex() {

    const route = useRoute();

    const { customers, flash } = usePage().props as unknown as PageProps;

    const {processing, delete: destroy} = useForm();

    const handleDelete = (id : number) => {
        if(confirm('Are you sure you want to delete this item?')){
            destroy(route('customer.destroy', id));
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Customer"/>
            <div className='m-4'> 
                <Link href={route('customer.create')}><Button>Add a New Customer</Button></Link>
            </div>

            <FlashMessage message={flash?.message} />

            {customers.length > 0 ? (
                <div className="m-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Address</TableHead>
                                <TableHead>Phone Number</TableHead>
                                <TableHead className="text-center">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {customers.map((customer) => (
                                <TableRow key={customer.id}>
                                    <TableCell>{customer.customer_name}</TableCell>
                                    <TableCell>{customer.email}</TableCell>
                                    <TableCell>{customer.address}</TableCell>
                                    <TableCell>{customer.phone_number}</TableCell>
                                    <TableCell className="text-center space-x-2">
                                        <EditButton routeName='customer.edit' id={customer.id} />
                                        <DeleteButton onClick={() => handleDelete(customer.id)} disabled={processing} />
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            ) : (
                <div className='mx-4'>No customer found.</div>
            )}
        </AppLayout>
    );
}
