"use client";
import { supabase } from "@/services/supabase";
import { useUser } from "@clerk/nextjs";
import React, { useEffect, useState } from "react";
import UserDetailContext from "@/context/UserDetailContext";

function Provider({ children }) {
    const {user}=useUser();
    const [userDetail,setUserDetail]=useState();
    const CreateNewUser=async ()=>{
        let { data: Users, error } = await supabase
            .from('Users')
            .select('*')
            .eq('email',user?.primaryEmailAddress.emailAddress)
            //console.log("Users",Users);
            if(Users.length===0 && user){
                const { data, error } = await supabase
                .from('Users')
                .insert([
                    {
                        name:user?.fullName,
                        email:user?.primaryEmailAddress.emailAddress
                    },
                ])
                .select();
                //console.log("New User Created",data);
                setUserDetail(data[0]);
                return;
            }
            setUserDetail(Users[0]);
    }
    useEffect(()=>{
        user && CreateNewUser();
    },[user]);
  return (
    <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
      <>{children}</>
    </UserDetailContext.Provider>
  );
}
export default Provider;