"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";


export function ContactSection() {
    const { toast } = useToast();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // In a real app, you would handle form submission here.
        // For example, send the data to a server.
        toast({
            title: "Message Sent!",
            description: "Thanks for reaching out. We'll get back to you soon.",
        });
        (event.target as HTMLFormElement).reset();
    };

    return (
        <section id="contact" className="py-20">
            <div className="container">
                <div className="mx-auto max-w-2xl">
                    <Card className="bg-card/80 backdrop-blur-sm">
                        <CardHeader className="text-center">
                            <CardTitle className="font-headline text-4xl font-bold">Contact Us</CardTitle>
                            <CardDescription>
                                Have a question or want to collaborate? Drop us a message!
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Name</Label>
                                    <Input id="name" name="name" required placeholder="Your Name" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" name="email" type="email" required placeholder="your.email@example.com" />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="message">Message</Label>
                                    <Textarea id="message" name="message" required placeholder="Your message..." rows={5} />
                                </div>
                                <Button type="submit" className="w-full" style={{ boxShadow: '0 0 20px -5px hsl(var(--primary))' }}>Send Message</Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}

export default ContactSection;
