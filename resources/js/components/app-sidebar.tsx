import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { ChartNoAxesCombined, FileChartColumn, FileChartLine, FileCheck, FilePenLine, FileSliders, HomeIcon, LayoutGrid, Library, NotepadText, Settings2Icon, Users, Vote } from 'lucide-react';
import AppLogo from './app-logo';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutGrid,
    },
    {
        title: 'Admission',
        href: '/admission',
        icon: FileSliders,
    },
    {
        title: 'Bursary',
        href: '/bursary',
        icon: FileChartColumn,
    },
    {
        title: 'Courses',
        href: '/courses',
        icon: Library,
    },
    {
        title: 'E-documentation',
        href: '/e-documentation',
        icon: FilePenLine,
    },
    {
        title: 'Elections',
        href: '/elections',
        icon: Vote,
    },
    {
        title: 'EO Reports',
        href: '/eo-reports',
        icon: FileChartLine,
    },
    {
        title: 'Hostel',
        href: '/hostel',
        icon: HomeIcon,
    },
    {
        title: 'Portal Settings',
        href: '/portal-settings',
        icon: Settings2Icon,
    },
    {
        title: 'Post UTME',
        href: '/post-utme',
        icon: NotepadText,
    },
    {
        title: 'Preset Courses',
        href: '/preset-courses',
        icon: Settings2Icon,
    },
    {
        title: 'Reports',
        href: '/reports',
        icon: ChartNoAxesCombined,
    },
    {
        title: 'Results',
        href: '/results',
        icon: FileCheck,
    },
    {
        title: 'Students',
        href: '/students',
        icon: Users,
    },
];


export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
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
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
