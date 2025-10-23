// "use client";

// import { useAuth } from '@/context/auth-context';
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
// import { Loader2 } from 'lucide-react';

// export default function DashboardPage() {
//     const { currentUser } = useAuth();
    
//     // The layout now guarantees that if this page renders, the user is logged in.
//     // We just show a loader while the currentUser data is being hydrated.
//     if (!currentUser) {
//         return (
//             <div className="flex items-center justify-center h-full">
//                 <Loader2 className="h-10 w-10 animate-spin" />
//             </div>
//         );
//     }
    
//     return (
//         <div className="space-y-8">
//             <header>
//                 <h1 className="font-headline text-4xl font-bold">Welcome, {currentUser.name}!</h1>
//                 <p className="text-lg text-muted-foreground">Here is an overview of your account.</p>
//             </header>
//             <Card>
//                 <CardHeader>
//                     <CardTitle>Your Details</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                     <p>Email: {currentUser.email}</p>
//                     <p>Mobile: {currentUser.mobile}</p>
//                 </CardContent>
//             </Card>
//         </div>
//     );
// }





"use client";

import { useAuth } from '@/context/auth-context';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, User, Mail, Phone, Calendar, Shield, Edit } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
    const { currentUser } = useAuth();
    const router = useRouter();
    
    if (!currentUser) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-lg text-muted-foreground">Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    // Get user initials for avatar
    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    const quickActions = [
        { label: "Browse Services", icon: Calendar, href: "/all-services" },
        { label: "Privacy & Security", icon: Shield, href: "/privacy" },
    ];

    const handleEditProfile = () => {
        router.push('/profile');
    };

    return (
        <div className="space-y-8 p-6">
            {/* Welcome Header */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div>
                    <h1 className="font-headline text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                        Welcome back, {currentUser.name}!
                    </h1>
                    <p className="text-xl text-muted-foreground mt-2">
                        Here's everything you need to know about your account.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <Card className="lg:col-span-2 border-0 shadow-lg">
                    <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-2xl font-bold flex items-center">
                                <User className="w-6 h-6 mr-3 text-primary" />
                                Profile Information
                            </CardTitle>
                            <Button 
                                variant="outline" 
                                size="sm" 
                                className="gap-2"
                                onClick={handleEditProfile}
                            >
                                <Edit className="w-4 h-4" />
                                Edit
                            </Button>
                        </div>
                        <CardDescription>
                            Your personal information and account details
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center space-x-4 p-4 rounded-lg bg-muted/50">
                            <Avatar className="h-16 w-16 border-2 border-primary/20">
                                <AvatarImage src={(currentUser as any).avatar} />
                                <AvatarFallback className="bg-primary text-primary-foreground text-lg font-semibold">
                                    {getInitials(currentUser.name)}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <h3 className="text-lg font-semibold">{currentUser.name}</h3>
                                <p className="text-sm text-muted-foreground">Active Member</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <div className="flex items-center text-sm text-muted-foreground mb-2">
                                    <Mail className="w-4 h-4 mr-2" />
                                    Email Address
                                </div>
                                <p className="font-medium text-foreground">{currentUser.email}</p>
                            </div>
                            
                            <div className="space-y-1">
                                <div className="flex items-center text-sm text-muted-foreground mb-2">
                                    <Phone className="w-4 h-4 mr-2" />
                                    Mobile Number
                                </div>
                                <p className="font-medium text-foreground">{currentUser.mobile}</p>
                            </div>
                        </div>

                        <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                            <div className="flex items-center">
                                <Shield className="w-5 h-5 text-green-600 mr-3" />
                                <div>
                                    <p className="font-semibold text-green-800 dark:text-green-300">
                                        Account Verified
                                    </p>
                                    <p className="text-sm text-green-600 dark:text-green-400">
                                        Your identity has been successfully verified
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Quick Actions Card - Updated */}
                <Card className="border-0 shadow-lg">
                    <CardHeader>
                        <CardTitle className="text-xl font-bold">Quick Actions</CardTitle>
                        <CardDescription>
                            Quick access to important features
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {quickActions.map((action, index) => (
                            <Button
                                key={index}
                                variant="outline"
                                className="w-full justify-start gap-3 h-12 text-left p-4 hover:bg-accent hover:text-accent-foreground transition-colors"
                                asChild
                            >
                                <a href={action.href}>
                                    <action.icon className="w-4 h-4" />
                                    {action.label}
                                </a>
                            </Button>
                        ))}
                    </CardContent>
                    <CardFooter className="border-t pt-6">
                        <div className="text-center w-full">
                            <p className="text-sm text-muted-foreground">
                                Last login: Today at {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}