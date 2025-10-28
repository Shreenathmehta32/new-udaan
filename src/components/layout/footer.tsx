import { Github, Twitter, Linkedin, Rocket } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { icon: Twitter, href: '#', name: 'Twitter' },
  { icon: Github, href: '#', name: 'Github' },
  { icon: Linkedin, href: '#', name: 'LinkedIn' },
];

const Footer = () => {
  return (
    <footer className="w-full border-t border-border/40 py-8">
      <div className="container flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2">
           <Rocket className="h-5 w-5 text-primary" style={{ filter: 'drop-shadow(0 0 5px hsl(var(--primary)))' }} />
          <p className="text-center text-sm leading-loose text-muted-foreground">
            &copy; {new Date().getFullYear()} Udaan Aerospace. All rights reserved.
          </p>
        </div>
        <div className="flex gap-4">
          {socialLinks.map((social) => (
            <Link key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground transition-colors hover:text-primary">
              <social.icon className="h-5 w-5" />
              <span className="sr-only">{social.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
