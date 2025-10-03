import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { MoveUpRight, Box, ArrowUp, Package } from 'lucide-react';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard( {
    label = 'Total Products',
    value = 90,
    delta = 45,
    deltaDirection = 'up',
}) {
    const isUp = deltaDirection === 'up';
    return (

        
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
                <div className='m-4  grid grid-cols-4 p-4 gap-4'>
                    {/* <div className="col-span-1 border bg-card text-card-foreground shadow rounded-sm p-4">
                        <div className="card-header my-1 flex flex-row justify-between">
                            Total Products
                            <div className="nav">
                                <MoveUpRight className='h-5 w-5'/>
                            </div>
                        </div>
                        <div className="card-content text-4xl">
                            90
                        </div>
                        <div className="card-footer text-xs mt-2">
                            45 Increased from last month
                        </div>
                    </div>
                    <div className="col-span-1 border bg-card text-card-foreground shadow rounded-sm p-4">
                        <div className="card-header my-1 flex flex-row justify-between">
                            Total Products
                            <div className="nav">
                                <MoveUpRight className='h-5 w-5'/>
                            </div>
                        </div>
                        <div className="card-content text-4xl">
                            90
                        </div>
                        <div className="card-footer text-xs mt-2">
                            45 Increased from last month
                        </div>
                    </div>
                    <div className="col-span-1 border bg-card text-card-foreground shadow rounded-sm p-4">
                        <div className="card-header my-1 flex flex-row justify-between">
                            Total Products
                            <div className="nav">
                                <MoveUpRight className='h-5 w-5'/>
                            </div>
                        </div>
                        <div className="card-content text-4xl">
                            90
                        </div>
                        <div className="card-footer text-xs mt-2">
                            45 Increased from last month
                        </div>
                    </div>
                    <div className="col-span-1 border bg-card text-card-foreground shadow rounded-sm p-4">
                        <div className="card-header my-1 flex flex-row justify-between">
                            Total Products
                            <div className="nav">
                                <MoveUpRight className='h-5 w-5'/>
                            </div>
                        </div>
                        <div className="card-content text-4xl flex flex-row items-center">
                            <div className="content">90</div>
                        </div>
                        <div className="card-footer text-xs mt-2">
                            45 Increased from last month
                        </div>
                    </div> */}
                </div>
        </AppLayout>
    );
}
