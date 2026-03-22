// 'use client';
// import { useParams } from "next/navigation";
// import React, { useEffect } from "react";
// import { supabase } from "@/services/supabase";
// import Header from "./_components/Header";
// import { useState } from "react";
// import DisplayResult from "./_components/DisplayResult";

// function SearchQueryResult() {
//     const { libId } = useParams();
//     const [searchInputRecord, setSearchInputRecord] = useState(null);
//     const GetSearchQueryRecord=async()=>{
//         let { data: Library, error } = await supabase
//         .from('Library')
//         .select('*')
//         .eq('libId', libId);
//         console.log(Library);
//         setSearchInputRecord(Library[0]);
//     }
//     useEffect(()=>{
//         GetSearchQueryRecord();
//     },[libId]);
//     return (
//         <div className="w-full">
//             <Header searchInputRecord={searchInputRecord} className="w-full" />
//             <div className="px-10 md:px-20 lg:px-36 xl:px-56 mt-20">
//                 <DisplayResult searchInputRecord={searchInputRecord} />
//             </div>
//         </div>
//     );
//     }

// export default SearchQueryResult;


'use client';
import { useParams } from "next/navigation";
import React, { useEffect, useState, useCallback } from "react";
import { supabase } from "@/services/supabase";
import Header from "./_components/Header";
import DisplayResult from "./_components/DisplayResult";

function SearchQueryResult() {
    const { libId } = useParams();
    const [searchInputRecord, setSearchInputRecord] = useState(null);

    const GetSearchQueryRecord = useCallback(async () => {
        if (!libId) return;
        const { data: Library, error } = await supabase
            .from('Library')
            .select('*,Chats(*)')
            .eq('libId', libId);

        if (error) {
            console.error("Error fetching Library:", error);
            return;
        }

        console.log(Library);
        setSearchInputRecord(Library[0]);
    }, [libId]);

    useEffect(() => {
        GetSearchQueryRecord();
    }, [GetSearchQueryRecord]);

    // Only render DisplayResult once searchInputRecord is available
    return (
        <div className="w-full">
            <Header searchInputRecord={searchInputRecord} className="w-full" />
            {searchInputRecord && (
                <div className="px-10 md:px-20 lg:px-36 xl:px-56 mt-20">
                    <DisplayResult searchInputRecord={searchInputRecord} />
                </div>
            )}
        </div>
    );
}

export default SearchQueryResult;
