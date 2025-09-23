import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import DashboardLayout from "../dashboard/layout"

export default function ProfilePage() {
  return (
    <DashboardLayout>
        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
            <div className="grid gap-4">
            <h1 className="text-2xl font-headline font-bold tracking-tight">Profile</h1>
            <Card>
                <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your personal details here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue="John Doe" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" defaultValue="john.doe@example.com" disabled />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="contact">Contact Number</Label>
                    <Input id="contact" type="tel" placeholder="+1 (555) 123-4567" />
                </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>Medical History</CardTitle>
                <CardDescription>This information helps provide better context for your results.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="medical-history">Relevant Medical History</Label>
                    <Textarea
                    id="medical-history"
                    placeholder="e.g., Type 2 Diabetes diagnosed in 2015, family history of glaucoma..."
                    className="min-h-[120px]"
                    />
                </div>
                </CardContent>
            </Card>
            <div className="flex justify-end">
                <Button>Save Changes</Button>
            </div>
            </div>
        </main>
    </DashboardLayout>
  )
}
