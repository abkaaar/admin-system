import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div>
                <div>
                    <Tabs defaultValue="account" className="p-4">
                        <TabsList className="w-full">
                            <TabsTrigger value="account" className="">Student Data</TabsTrigger>
                            <TabsTrigger value="acceptance-fees">Acceptance Fees</TabsTrigger>
                            <TabsTrigger value="school-fees">School Fees</TabsTrigger>
                            <TabsTrigger value="other-fees">Other Fees</TabsTrigger>
                            <TabsTrigger value="academics">Academics</TabsTrigger>
                        </TabsList>
                        <TabsContent value="account">Make changes to your account here.</TabsContent>
                        <TabsContent value="acceptance-fees">Manage acceptance fees here.</TabsContent>
                        <TabsContent value="school-fees">Manage school fees here.</TabsContent>
                        <TabsContent value="other-fees">Manage other fees here.</TabsContent>
                        <TabsContent value="academics">Manage academics here.</TabsContent>
                    </Tabs>
                </div>
            </div>
        </AppLayout>
    );
}
