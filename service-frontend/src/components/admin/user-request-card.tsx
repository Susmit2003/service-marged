"use client";

import { useState } from "react";
import type { UserProfile } from "@/types";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { approveProvider } from "@/lib/actions/admin.actions";
import { Loader2 } from "lucide-react";

export function UserRequestCard({ user }: { user: UserProfile }) {
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleApprove = async () => {
        setIsLoading(true);
        try {
            await approveProvider(user._id);
            toast({ title: "Success", description: `${user.name} has been approved as a provider.` });
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>{user.name}</CardTitle>
                <CardDescription>{user.email} | {user.mobile}</CardDescription>
            </CardHeader>
            <CardFooter>
                <Button onClick={handleApprove} disabled={isLoading}>
                    {isLoading ? <Loader2 className="animate-spin" /> : "Approve"}
                </Button>
            </CardFooter>
        </Card>
    );
}