"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SearchCheck ,Atom,Cpu,Globe,Paperclip,Mic,AudioLines, ArrowRight} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AIModelOption } from "@/services/Shared";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useUser } from "@clerk/nextjs";
import { supabase } from "@/services/supabase";
import { v4 as uuidv4 } from "uuid";
import { useRouter } from "next/navigation";
function ChatInputBox() {
    const [userSearchInput, setUserSearchInput] = useState();
    const [searchType, setSearchType] = useState('search');
    const {user}=useUser();
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const onSearchQuery=async()=>{
        setLoading(true);
        const  libId=uuidv4();
        const {data}=await supabase.from('Library').insert([
            {
                searchInput:userSearchInput,
                userEmail:user?.primaryEmailAddress?.emailAddress,
                type:searchType,
                libId:libId
            }
        ]).select();
        setLoading(false);
        router.push('/search/'+libId);
        //console.log(data[0]);
    }
  return (
    <div className="flex flex-col h-screen items-center justify-center w-full">
      <Image src="/logo2.png" alt="Logo" width={260} height={250} />
      <div className="p-2 w-full max-w-2xl border rounded-2xl mt-10">
        

        <div className="flex justify-between items-end">
            <Tabs defaultValue="Search" className="w-[400px]">
                <TabsContent value="Search">
                    <input onChange={(e) => setUserSearchInput(e.target.value)} type="text" placeholder="Ask Anything..." className="w-full p-4 outline-none " />
                </TabsContent>
                <TabsContent value="Research">
                    <input onChange={(e) => setUserSearchInput(e.target.value)} type="text" placeholder="Research Anything..." className="w-full p-4 outline-none " /></TabsContent>
                <TabsList>
                    <TabsTrigger value="Search" className="text-primary" onChange={() => setSearchType('search')}> <SearchCheck /> Search</TabsTrigger>
                    <TabsTrigger value="Research" className="text-primary" onChange={() => setSearchType('research')}><Atom /> Research</TabsTrigger>
                </TabsList>
            </Tabs>
            <div className="flex  items-center">
                
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant='ghost'><Cpu className="text-grey-500 h-5 w-5"/></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                        {/* <DropdownMenuLabel>My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator /> */}
                        {AIModelOption.map((model,index) => (
                            <DropdownMenuItem key={index}>
                                <div className="mb-1">
                                    <h2 className="text-sm font-medium">{model.name}</h2>
                                    <p className="text-xs">{model.desc}</p>
                                </div>
                            </DropdownMenuItem>
                        ))}
                        
                    </DropdownMenuContent>
                </DropdownMenu>
                <Button variant='ghost'><Globe className="text-grey-500 h-5 w-5"/></Button>
                <Button variant='ghost'><Paperclip className="text-grey-500 h-5 w-5"/></Button>
                <Button variant='ghost'><Mic className="text-grey-500 h-5 w-5"/></Button>

                <Button onClick={()=>{
                    userSearchInput?onSearchQuery():null
                }}>
                    {!userSearchInput?<AudioLines className="text-white h-5 w-5"/>:<ArrowRight className="text-white h-5 w-5" disabled={loading} />}
                </Button>
            </div>
        </div>
      </div>
    </div>
  );
}

export default ChatInputBox;
