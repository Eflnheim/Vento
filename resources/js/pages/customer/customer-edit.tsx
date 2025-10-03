import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { PageProps, type BreadcrumbItem } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Terminal } from 'lucide-react';
import { useRoute } from 'ziggy-js';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Customers',
        href: '/customer/index',
    },
    {
        title: 'Edit an Existing Customer',
        href: '/customer/edit'
    }
];

export default function CustomerEdit() {

    const { customer } = usePage().props as unknown as PageProps;

    const {data, setData, put, processing, errors} = useForm({
        customer_name: customer.customer_name,
        email: customer.email,
        address: customer.address,
        phone_number: customer.phone_number
    })

    const route = useRoute();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // console.log(data)
        put(route('customer.update', customer.id));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="customer"/>
            <div className='p-4'>
                <form onSubmit={handleSubmit} className='grid grid-cols-2 gap-4'>

                    {Object.keys(errors).length > 0 && (
                    <Alert>
                        <Terminal />
                        <AlertTitle>Errors !</AlertTitle>
                        <AlertDescription>
                            <ul>
                                {Object.entries(errors).map(([Key, message]) => (
                                    <li key={Key}>{message as string}</li>
                                ))}
                            </ul>
                        </AlertDescription>
                    </Alert>
                    )}

                    <div className='col-span-1'>
                        <Label htmlFor='name'>Customer Name</Label>
                        <Input 
                            placeholder='Customer name' 
                            value={data.customer_name} 
                            onChange={(e) => {setData('customer_name', e.target.value)}}>
                        </Input>
                    </div>

                    <div className='col-span-1'>
                        <Label htmlFor='code'>Email</Label>
                        <Input
                            placeholder='Email'
                            value={data.email}
                            onChange={(e) => {setData('email', e.target.value)}}>
                        </Input>
                    </div>

                    <div className='col-span-1'>
                        <Label htmlFor='code'>Address</Label>
                        <Input
                            placeholder='Address'
                            value={data.address}
                            onChange={(e) => {setData('address', e.target.value)}}>
                        </Input>
                    </div>

                    <div className='col-span-1'>
                        <Label htmlFor='code'>Phone Number</Label>
                        <Input
                            placeholder='Phone Number'
                            value={data.phone_number}
                            onChange={(e) => {setData('phone_number', e.target.value)}}>
                        </Input>
                    </div>

                    <Button disabled={processing} type='submit' className='mt-1 col-span-2'>Save</Button>
                </form>
            </div>
        </AppLayout>
    );
}
