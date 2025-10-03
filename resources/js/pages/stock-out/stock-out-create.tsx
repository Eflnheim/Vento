import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, PageProps } from '@/types';
import { format } from "date-fns"
import { Head, useForm, usePage } from '@inertiajs/react';
import { useRoute } from 'ziggy-js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import DatePicker from '@/components/custom-components/date-picker';
import { Terminal } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Stock-Out Record',
        href: '/stock-out/index',
    },
    {
        title: 'Add a New Record',
        href: '/stock-out/create'
    }
];

export default function StockOutCreate() {

    const { products, customers } = usePage().props as unknown as PageProps

    const today = new Date();

    const {data, setData, post, processing, errors} = useForm({
        product_id: '',
        customer_id: '',
        quantity: '',
        transaction_date: format(today, 'yyyy-MM-dd'),
        note: '',
    })

    const route = useRoute();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(data);
        post(route('stock-out.store'));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Stock-Out"/>
            <div className='p-4'>
                <form onSubmit={handleSubmit} className='grid grid-cols-4 gap-4 w-full'>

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

                    <div className='col-span-2'>
                        <Label htmlFor='product_id'>Product</Label>
                        <Select
                            value={data.product_id}
                            onValueChange={(val) => setData('product_id', val)}
                            disabled={products.length === 0}>
                            <SelectTrigger id="product_id">
                                {products.length === 0 ? (
                                    <SelectValue placeholder="No Product Available" />
                                ) : (
                                    <SelectValue placeholder="Select Product" />
                                )}
                            </SelectTrigger>
                            <SelectContent> 
                                {products.map((product) => (
                                    <SelectItem key={product.id} value={String(product.id)}>
                                        {product.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className='col-span-2'>
                        <Label htmlFor='customer_id'>Customer</Label>
                        <Select
                            value={data.customer_id}
                            onValueChange={(val) => setData('customer_id', val)}
                            disabled={customers.length === 0}>
                            <SelectTrigger id="customer_id">
                                {customers.length === 0 ? (
                                    <SelectValue placeholder="No Customer Available" />
                                ) : (
                                    <SelectValue placeholder="Select Customer" />
                                )}
                            </SelectTrigger>
                            <SelectContent> 
                                {customers.map((customer) => (
                                    <SelectItem key={customer.id} value={String(customer.id)}>
                                        {customer.customer_name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className='col-span-2'>
                        <Label htmlFor='quantity'>Quantity</Label>
                        <Input 
                            type='number'
                            placeholder='Product Quantity' 
                            value={data.quantity}
                            min={0}
                            onChange={(e) => {setData('quantity', ((e.target.value)))}}>
                        </Input>
                    </div>

                    <div className="col-span-2">
                        <DatePicker 
                            value={data.transaction_date} 
                            onChange={(val) => setData('transaction_date', val)} 
                            defaultToday>
                        </DatePicker>
                    </div>
                    
                    <div className='col-span-4'>
                        <Label htmlFor='note'>Note</Label>
                        <Textarea 
                            placeholder='Record Note'
                            value={data.note}
                            onChange={(e) => {setData('note', e.target.value)}}>
                        </Textarea>
                    </div>
                    <Button className='col-span-4' disabled={processing} type='submit'>Save</Button>
                </form>
            </div>
        </AppLayout>
    );
}