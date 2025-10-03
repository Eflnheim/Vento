import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid, Package, LayoutList, ArrowRightLeft, ArrowLeftFromLine, ArrowRightFromLine, Container, UserStar } from 'lucide-react';
import AppLogo from './app-logo';
import { route } from 'ziggy-js';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Products',
        href: '/products/index',
        icon: Package,
    },
    {
        title: 'Category',
        href: '/category/index',
        icon: LayoutList
    },
    {
        title: 'Supplier',
        href: '/supplier/index',
        icon: Container
    },
    {
        title: 'Customer',
        href: '/customer/index',
        icon: UserStar
    },
    // {
    //     title: 'Transactions',
    //     href: '#',
    //     icon: ArrowRightLeft
    // },
    {
        title: 'Stock-In',
        href: '/stock-in/index',
        icon: ArrowLeftFromLine
    }, 
    {
        title: 'Stock-Out',
        href: '/stock-out/index',
        icon: ArrowRightFromLine
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
