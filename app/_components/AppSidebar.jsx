"use client";
import "../globals.css";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { SignOutButton, SignUpButton, useUser } from "@clerk/nextjs";
import { UserButton } from "@clerk/nextjs";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenu
} from "@/components/ui/sidebar"
import { Compass, GalleryHorizontalEnd, LogIn, Search } from "lucide-react";
import { usePathname } from "next/navigation";

const MenuOptions=[
    {
        title:"Home",
        icon:Search,
        path:"/"
    },
    {
        title:"Discover",
        icon:Compass,
        path:"/discover"
    },
    {
        title:"Library",
        icon:GalleryHorizontalEnd,
        path:"/library"
    },
    // {
    //     title:"SignIn",
    //     icon:LogIn,
    //     path:"/sign-in"
    // }
]


export function AppSidebar() {
    const path=usePathname();
    const {user}=useUser();
  return (
    <Sidebar>
      <SidebarHeader className="bg-yellow-50 flex items-center  py-5">
        <Image src="/logo.png" alt="Logo" width={180} height={140} />
      </SidebarHeader>
      <SidebarContent className="bg-yellow-50">
        <SidebarGroup />
        <SidebarContent>
            <SidebarMenu>
                {MenuOptions.map((menu,index)=>(
                    <SidebarMenuItem key={index}>
                        <SidebarMenuButton asChild 
                        className={`p-5 py-6 hover:bg-transparent hover:font-bold
                        ${path===menu.path?"bg-transparent font-bold":""}`}>
                            <a href={menu.path}>
                                <menu.icon className="h-8 w-8"/>
                                <span className="text-lg">{menu.title}</span>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
            
            {!user ? (
                <SignUpButton mode="modal">
                    <Button className='rounded-full mx-4 mt-4 cursor-pointer'>Sign Up</Button>
                </SignUpButton>
            ) : (
                <SignOutButton>
                    <Button className='rounded-full mx-4 mt-4 cursor-pointer'>Logout</Button>
                </SignOutButton>
            )}
        </SidebarContent>
        <SidebarGroup />
      </SidebarContent>
        <SidebarFooter>
          <UserButton />
        </SidebarFooter>
    </Sidebar>
  )
}