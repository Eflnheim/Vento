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
import { Terminal } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products/index'
    },
    {
        title: 'Add a New Product',
        href: '/products/create'
    }
];

export default function ProductsCreate() {

    const { categories } = usePage().props as unknown as PageProps

    const {data, setData, post, processing, errors} = useForm({
        name: '',
        category_id: '',
        unit: '',
        stock: '',
        min_stock : '',
        description: '',
    })

    const route = useRoute();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('products.store'));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products"/>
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

                    <div className='col-span-4 md:col-span-2'>
                        <Label htmlFor='name'>Name</Label>
                        <Input 
                            placeholder='Product Name' 
                            value={data.name} 
                            onChange={(e) => {setData('name', e.target.value)}}>
                        </Input>
                    </div>

                    <div className='col-span-4 md:col-span-2'>
                        <Label htmlFor='category_id'>Category</Label>
                        <Select
                            value={data.category_id}
                            onValueChange={(val) => setData('category_id', val)}>
                            <SelectTrigger id="category_id">
                                <SelectValue placeholder="Select Category" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((category) => (
                                    <SelectItem key={category.id} value={String(category.id)}>
                                        {category.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className='col-span-4 md:col-span-2'>
                        <Label htmlFor='unit'>Unit</Label>
                        <Select 
                            value={data.unit}
                            onValueChange={(val) => {setData('unit', val)}}>
                            <SelectTrigger id='unit'>
                                <SelectValue placeholder="Select Unit"></SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="pcs">Pcs</SelectItem>
                                <SelectItem value="set">Set</SelectItem>
                                <SelectItem value="pack">Pack</SelectItem>
                                <SelectItem value="m">Meter</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className='col-span-4 md:col-span-1'>
                        <Label htmlFor='stock'>Stock</Label>
                        <Input 
                            type='number'
                            placeholder='Product Stock' 
                            value={data.stock}
                            min={0}
                            onChange={(e) => {setData('stock', ((e.target.value)))}}>
                        </Input>
                    </div>

                    <div className='col-span-4 md:col-span-1'>
                        <Label htmlFor='min_stock'>Minimum Stock</Label>
                        <Input 
                            type='number'
                            placeholder='Minimum Product Stock'
                            value={data.min_stock}
                            min={0} 
                            onChange={(e) => {setData('min_stock', ((e.target.value)))}}>
                        </Input>
                    </div>

                    <div className='col-span-4'>
                        <Label htmlFor='description'>Description</Label>
                        <Textarea 
                            placeholder='Product Description'
                            value={data.description}
                            onChange={(e) => {setData('description', e.target.value)}}>
                        </Textarea>
                    </div>
                    <Button className='col-span-4' disabled={processing} type='submit'>Save</Button>
                </form>
            </div>
        </AppLayout>
    );
}