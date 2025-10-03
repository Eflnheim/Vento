import { InertiaLinkProps } from '@inertiajs/react';
import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface Category{
    id: number;
    name: string;
    code: string;
    description: string;
}

export interface Product{
    id: number;
    sku: string;
    name: string;
    category_id: number;
    unit: string;
    stock: number | string;
    min_stock: number | string;
    description: string;
    category: Category;
}

export interface Supplier{
    id: number;
    supplier_name: string;
    email: string;
    address: string;
    phone_number: string;
}

export interface Customer{
    id: number;
    customer_name: string;
    email: string;
    address: string;
    phone_number: string;
}

// export interface Transaction {
//     id: number;
//     transaction_code : string;
//     product_id: number;
//     type: string;
//     quantity: number | string;
//     transaction_date: string;
//     note: string;
//     product: Product;
// }

export interface StockIn{
    id: number;
    transaction_code : string;
    product_id: number;
    supplier_id: number;
    quantity: number | string;
    transaction_date: string;
    note: string;
    product: Product;
    supplier: Supplier;
}

export interface StockOut{
    id: number;
    transaction_code : string;
    product_id: number;
    customer_id: number;
    quantity: number | string;
    transaction_date: string;
    note: string;
    product: Product;
    customer: Customer;
}

interface PageProps{
    flash?: { message?:string };
    categories: Category[];
    category: Category;
    products: Product[];
    product : Product;
    suppliers: Supplier[];
    supplier: Supplier;
    customers: Customer[];
    customer: Customer;
    // transactions: Transaction[];
    // transaction: Transaction;
    stock_ins: StockIn[];
    stock_in: StockIn;
    stock_outs: StockOut[]; 
    stock_out: StockOut;
}