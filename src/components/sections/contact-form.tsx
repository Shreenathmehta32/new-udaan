"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

const ContactForm = () => {
    return (
        <div className="text-center">
             <Button asChild style={{ boxShadow: '0 0 20px -5px hsl(var(--primary))' }} size="lg">
                <Link href="mailto:Shreenath32s33@gmail.com">Send Message</Link>
            </Button>
        </div>
    )
}

export default ContactForm;
