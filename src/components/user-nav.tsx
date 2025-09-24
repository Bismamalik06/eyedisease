
'use client';

import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LayoutDashboard, LifeBuoy, LogOut, User } from 'lucide-react';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export function UserNav() {
  const defaultAvatar = PlaceHolderImages.find((p) => p.id === 'user-avatar-1');
  const [name, setName] = useState("Your Name");
  const [email, setEmail] = useState("youremail@gmail.com");
  const [fallback, setFallback] = useState("U");
  const [avatar, setAvatar] = useState(defaultAvatar?.imageUrl);
  const router = useRouter();

  const updateUserData = () => {
    if (typeof window !== 'undefined') {
      const storedName = localStorage.getItem('user_name');
      const storedEmail = localStorage.getItem('user_email');
      const storedAvatar = localStorage.getItem('user_avatar');

      if (storedName) {
        setName(storedName);
        setFallback(storedName.split(' ').map(n => n[0]).join('').toUpperCase());
      }
      if (storedEmail) {
        setEmail(storedEmail);
      }
      if (storedAvatar) {
        setAvatar(storedAvatar);
      }
    }
  };

  useEffect(() => {
    updateUserData();
    
    window.addEventListener('storage', updateUserData);

    return () => {
        window.removeEventListener('storage', updateUserData);
    }
  }, []);

  const handleLogout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('isLoggedIn');
    }
    router.push('/login');
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-9 w-9 rounded-full">
          <Avatar className="h-9 w-9">
             {avatar && (
              <AvatarImage src={avatar} alt="User Avatar" />
            )}
            <AvatarFallback>{fallback}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/dashboard">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              <span>Dashboard</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
             <Link href="/profile">
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
             </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
         <DropdownMenuItem asChild>
            <Link href="#">
                <LifeBuoy className="mr-2 h-4 w-4" />
                <span>Support</span>
            </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
