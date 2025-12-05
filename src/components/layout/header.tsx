"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase/config";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LifeBuoy, LogOut, Menu, Orbit, Server } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "../ui/sheet";

const Logo = () => (
    <Link href="/" className="flex items-center gap-2">
        <Orbit className="h-10 w-10 text-primary animate-spin-slow" />
        <span className="text-2xl font-bold tracking-tighter text-white">HexGen</span>
    </Link>
);


export default function Header() {
  const { user } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut(auth);
    router.push("/");
  };

  return (
    <>
    <div className="bg-primary text-primary-foreground text-center p-2 text-sm font-bold animate-pulse">
        HOSTING RESTOCK !!
    </div>
    <header className="sticky top-0 z-50 w-full border-b border-border/20 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <div className="flex items-center gap-6">
            <Logo />
        </div>
        <div className="flex items-center gap-4">
            <nav className="hidden md:flex gap-1">
                <Button variant="link" asChild className="text-muted-foreground hover:text-white"><Link href="#features">Features</Link></Button>
                <Button variant="link" asChild className="text-muted-foreground hover:text-white"><Link href="#pricing">Pricing</Link></Button>
                <Button variant="link" asChild className="text-muted-foreground hover:text-white"><Link href="#support">Support</Link></Button>
            </nav>
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? ''} />
                    <AvatarFallback>{user.email?.[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.displayName}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push('/dashboard')}>
                  <Server className="mr-2 h-4 w-4" />
                  <span>Dashboard</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LifeBuoy className="mr-2 h-4 w-4" />
                  <span>Support</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
             <div className="hidden sm:flex">
                <Button onClick={() => router.push("/login")}>
                    Login
                </Button>
             </div>
          )}
          <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                    <Menu />
                    <span className="sr-only">Toggle Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                <div className="mb-8">
                    <Logo />
                </div>
                 <nav className="grid gap-4 text-lg font-medium">
                    <Link href="#features" className="text-muted-foreground hover:text-white">Features</Link>
                    <Link href="#pricing" className="text-muted-foreground hover:text-white">Pricing</Link>
                    <Link href="#support" className="text-muted-foreground hover:text-white">Support</Link>
                     { !user && <Link href="https://panel.hexgen.shop" target="_blank" rel="noopener noreferrer" className="mt-4"><Button className="w-full">Login</Button></Link> }
                </nav>
            </SheetContent>
           </Sheet>
        </div>
      </div>
    </header>
    </>
  );
}
