import Link from 'next/link';
import { Orbit, Twitter, Github, Linkedin } from 'lucide-react';

const Logo = () => (
    <Link href="/" className="flex items-center gap-2">
        <Orbit className="h-8 w-8 text-primary animate-spin-slow" />
        <span className="text-2xl font-bold tracking-tighter text-white">Aura Nodes</span>
    </Link>
);


export default function Footer() {
  return (
    <footer className="bg-background border-t border-border/40">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
             <Logo />
            <p className="text-muted-foreground">Premium hosting for your Minecraft adventures. Blazing fast, always online.</p>
            <div className="flex gap-4 mt-2">
                <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Github /></Link>
                <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin /></Link>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-white">Minecraft Hosting</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white">Game Hosting</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white">VPS Hosting</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white">Discord Bot Hosting</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-white">Contact Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white">FAQ</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white">Knowledgebase</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white">System Status</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-muted-foreground hover:text-white">About Us</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white">Careers</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white">Privacy Policy</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border/40 pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Aura Nodes. All rights reserved.</p>
          <p className="text-sm mt-2">Designed by Zenova (Taimiya Amjad)</p>
        </div>
      </div>
    </footer>
  );
}
