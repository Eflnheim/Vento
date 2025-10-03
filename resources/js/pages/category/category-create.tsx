import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { Terminal } from 'lucide-react';
import { useRoute } from 'ziggy-js';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Categories',
        href: '/category/index',
    },
    {
        title: 'Add a New Category',
        href: '/category/create'
    }
];

export default function CategoryCreate() {

    const {data, setData, post, processing, errors} = useForm({
        name: '',
        code: '',
        description: '',
    })

    const route = useRoute();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('category.store'));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Category"/>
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
                        <Label htmlFor='name'>Name</Label>
                        <Input 
                            placeholder='Category name' 
                            value={data.name} 
                            onChange={(e) => {setData('name', e.target.value)}}>
                        </Input>
                    </div>

                    <div className='col-span-1'>
                        <Label htmlFor='code'>Category Code</Label>
                        <Input
                            placeholder='Category Code'
                            value={data.code}
                            onChange={(e) => {setData('code', e.target.value)}}>
                        </Input>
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
