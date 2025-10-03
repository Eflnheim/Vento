import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { PageProps, type BreadcrumbItem } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Terminal } from 'lucide-react';
import { useRoute } from 'ziggy-js';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Categories',
        href: '/category/index',
    },
    {
        title: 'Edit an Existing Category',
        href: '/category/edit'
    }
];

export default function CategoryEdit() {

    const { category } = usePage().props as unknown as PageProps;

    const {data, setData, put, processing, errors} = useForm({
        name: category.name,
        code: category.code,
        description: category.description,
    })

    const route = useRoute();

    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('category.update', category.id));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Category"/>
            <div className='p-4'>
                <form onSubmit={handleUpdate} className='grid grid-cols-2 gap-4'>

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
                        <Label htmlFor='name'>Name</Label>
                        <Input 
                            placeholder='Category name' 
                            value={data.name} 
                            onChange={(e) => {setData('name', e.target.value)}}>
                        </Input>
                    </div>

                    <div className='col-span-1'>
                        <Label htmlFor='code'>Code</Label>
                        <Input 
                            placeholder='Category Code'
                            value={data.code}
                            onChange={(e) => {setData('code', e.target.value)}}></Input>
                    </div>

                    <div className='col-span-2'>
                        <Label htmlFor='description'>Description (Optional)</Label>
                        <Textarea 
                            placeholder='Category Description'
                            value={data.description}
                            onChange={(e) => {setData('description', e.target.value)}}>
                        </Textarea>
                    </div>
                    <Button disabled={processing} type='submit' className='mt-1 col-span-2'>Save</Button>
                </form>
            </div>
        </AppLayout>
    );
}
