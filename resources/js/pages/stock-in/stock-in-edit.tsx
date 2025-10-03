import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, PageProps } from '@/types';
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
        title: 'Stock-In Record',
        href: '/stock-in/index',
    },
    {
        title: 'Edit an Existing Record',
        href: '/stock-in/edit'
    }
];

export default function EditStockIn() {

    const { stock_in, products, suppliers } = usePage().props as unknown as PageProps

    const {data, setData, put, processing, errors} = useForm({
        product_id: String(stock_in.product_id),
        supplier_id: String(stock_in.supplier_id),
        quantity: stock_in.quantity,
        transaction_date: stock_in.transaction_date,
        note: stock_in.note ?? '',
    })

    const route = useRoute();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('stock-in.update', stock_in.id));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Stock-In"/>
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
                            onValueChange={(val) => setData('product_id', val)}>
                            <SelectTrigger id="product_id">
                                <SelectValue placeholder="Select Product" />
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
                        <Label htmlFor='supplier_id'>Supplier</Label>
                        <Select
                            value={data.supplier_id}
                            onValueChange={(val) => setData('supplier_id', val)}>
                            <SelectTrigger id="supplier_id">
                                <SelectValue placeholder="Select Supplier" />
                            </SelectTrigger>
                            <SelectContent>
                                {suppliers.map((supplier) => (
                                    <SelectItem key={supplier.id} value={String(supplier.id)}>
                                        {supplier.supplier_name}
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