// import React, { useEffect } from "react";
// import { useState } from "react";
// import { LucideSparkles,LucideImage, LucideVideo,LucideList} from "lucide-react";
// import AnswerDisplay from "./AnswerDisplay";
// import axios from "axios";
// import { SEARCH_RESULT } from "@/services/Shared";
// import { title } from "process";
// import { supabase } from "@/services/supabase";
// import { useParams } from "next/navigation";
// const tabs = [
//   { label: 'Answer', icon: LucideSparkles },
//   { label: 'Images', icon: LucideImage },
//   { label: 'Videos', icon: LucideVideo },
//   { label: 'Sources', icon: LucideList, badge: 10 },
// ];

// function DisplayResult({ searchInputRecord }) {
//     const [activeTab, setActiveTab] = useState('Answer');
//     const [searchResult, setSearchResult] = useState(SEARCH_RESULT); //SEARCH_RESULT is for testing
//     const {libId} = useParams();
//     const searchBraveFormat = async () => {
//         try {
//             // const result = await axios.post("/api/web-search-api", {
//             //     searchInput: searchInputRecord?.searchInput,
//             //     searchType:searchInputRecord?.type
//             // });

//             // console.log("Brave-style data:", result.data);
//             // console.log(JSON.stringify(result.data));
            
//             const searchResp=SEARCH_RESULT;   //replace SEARCH_RESULT with result.data in production
            
//             const formattedSearchResp=searchResp?.web?.results?.map((item,index)=>(
//                 {
//                     title:item?.title,
//                     description:item?.description,
//                     long_name:item?.profile?.long_name,
//                     img:item?.profile?.img,
//                     url:item?.url,
//                     thumbnail:item?.thumbnail?.src
//                 }
//             ))
//             console.log("Formatted Search Response:", formattedSearchResp);
//             // save to db
//             const { data, error } = await supabase
//                 .from('Chats')
//                 .insert([
//                     {
//                         libId: libId,
//                         searchResult: formattedSearchResp
//                     },
//                 ])
//                 .select()
//             console.log("Supabase inserted response:", data);

//             //pass data to ai model

//             const GenerateAiResp=async(formattedSearchResp, recordId)=>{
//                 const result =await axios.post('/api/llm-model', {
//                     searchInput: searchInputRecord?.searchInput,
//                     searchResult: formattedSearchResp,
//                     recordId: recordId
//                 });
//                 console.log("Inngest LLM model response:", result.data);
//                 const runId=result.data;
//                 // checking the status of inngest running when its completed we will fetch aiResp from db
//                 const interval=setInterval(async()=>{
//                     const runResp=await axios.post('/api/get-inngest-status', {
//                     runId: runId
//                     });
//                     console.log("Inngest run response:", runResp);
//                     if(runResp?.data?.data[0]?.status=="Completed"){
//                         console.log("Inngest run completed:", runResp.data);
//                         clearInterval(interval);
//                         // fetch aiResp from db

//                     }
//                 }, 1000)

//             }
//             await GenerateAiResp(formattedSearchResp, data?.[0]?.id);

//         } catch (error) {
//             console.error("Error fetching search data:", error.response?.data || error.message);
//             return null;
//         }
//     };

//     useEffect(() => {
//         //commenting this only in testing mode
//         searchInputRecord&&searchBraveFormat();
//     }, [searchInputRecord]);

//     return (
//         <div className="mt-7">
//             <h2 className="font-md text-3xl line-clamp-2">{searchInputRecord?.searchInput}</h2>
//             <div className="flex items-center space-x-6 border-b border-gray-200 pb-2 mt-6">
//                 {tabs.map(({ label, icon: Icon, badge }) => (
//                     <button
//                     key={label}
//                     onClick={() => setActiveTab(label)}
//                     className={`flex items-center gap-1 relative text-sm font-medium text-gray-700 hover:text-black ${
//                         activeTab === label ? 'text-black' : ''
//                     }`}
//                     >
//                     <Icon className="w-4 h-4" />
//                     <span>{label}</span>
//                     {badge && (
//                         <span className="ml-1 text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
//                         {badge}
//                         </span>
//                     )}
//                     {activeTab === label && (
//                         <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-black rounded"></span>
//                     )}
//                     </button>
//                 ))}

//                 <div className="ml-auto text-sm text-gray-500">
//                     1 task <span className="ml-1"></span>
//                 </div>
//             </div>
//             <div>
//                 {activeTab === 'Answer' && <AnswerDisplay searchResult={searchResult} />}
//                 {activeTab === 'Images' && <div>Images Content</div>}
//                 {activeTab === 'Videos' && <div>Videos Content</div>}
//                 {activeTab === 'Sources' && <div>Sources Content</div>}
//             </div>
//         </div>
//     );
// }

// export default DisplayResult;

import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { LucideSparkles, LucideImage, LucideVideo, LucideList, Loader2Icon } from "lucide-react";
import AnswerDisplay from "./AnswerDisplay";
import axios from "axios";
import { SEARCH_RESULT } from "@/services/Shared";
import { title } from "process";
import { supabase } from "@/services/supabase";
import { useParams } from "next/navigation";
import ImageListTab from "./ImageListTab";
import SourceListTab from "./SourceListTab";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

const tabs = [
  { label: 'Answer', icon: LucideSparkles },
  { label: 'Images', icon: LucideImage },
  { label: 'Videos', icon: LucideVideo },
  { label: 'Sources', icon: LucideList, badge: 10 },
];

function DisplayResult({ searchInputRecord }) {
    const [activeTab, setActiveTab] = useState('Answer');
    const [searchResult, setSearchResult] = useState(searchInputRecord); //SEARCH_RESULT is for testing
    const { libId } = useParams();
    const  [loadingSearch, setLoadingSearch] = useState(false);
    const [userInput, setUserInput] = useState();
    const hasRunRef = useRef(false); // prevent multiple inserts/polling

    const searchBraveFormat = async () => {
        if (hasRunRef.current) return; // stop if already run
        hasRunRef.current = true;
        //final
        try {
            setLoadingSearch(true);
            // const result = await axios.post("/api/web-search-api", {
            //     searchInput: userInput??searchInputRecord?.searchInput,
            //     searchType:searchInputRecord?.type??'Search'
            // });

            // console.log("Brave-style data:", result.data);
            // console.log(JSON.stringify(result.data));
            
            const searchResp = SEARCH_RESULT;   //replace SEARCH_RESULT with result.data in production
            
            const formattedSearchResp = searchResp?.web?.results?.map((item, index) => (
                {
                    title: item?.title,
                    description: item?.description,
                    long_name: item?.profile?.long_name,
                    img: item?.profile?.img,
                    url: item?.url,
                    thumbnail: item?.thumbnail?.src
                }
            ))
            console.log("Formatted Search Response:", formattedSearchResp);

            // save to db
            const { data, error } = await supabase
                .from('Chats')
                .insert([
                    {
                        libId: libId,
                        searchResult: formattedSearchResp,
                        userSearchInput: userInput ?? searchInputRecord?.searchInput
                    },
                ])
                .select()
                await GetSearchRecords();
            //console.log("Supabase inserted response:", data);

            //pass data to ai model
            const GenerateAiResp = async (formattedSearchResp, recordId) => {
                const result = await axios.post('/api/llm-model', {
                    searchInput: searchInputRecord?.searchInput,
                    searchResult: formattedSearchResp,
                    recordId: recordId
                });
                console.log("Inngest LLM model response:", result.data);
                const runId = result.data;

                // checking the status of inngest running when its completed we will fetch aiResp from db
                let interval = setInterval(async () => {
                    try {
                        const runResp = await axios.post('/api/get-inngest-status', {
                            runId: runId
                        });
                        console.log("Inngest run response:", runResp);

                        if (runResp?.data?.data[0]?.status === "Completed") {
                            console.log("Inngest run completed:", runResp.data);
                            await GetSearchRecords();
                            clearInterval(interval);

                            //get updates data from db
                            
                        }
                    } catch (err) {
                        console.error("Error polling Inngest:", err);
                    }
                }, 1000);

            }
            setLoadingSearch(false);
            await GenerateAiResp(formattedSearchResp, data?.[0]?.id);

        } catch (error) {
            console.error("Error fetching search data:", error.response?.data || error.message);
            return null;
        }
    };

    const GetSearchRecords = async ()=>{
        const { data: Library, error } = await supabase
                    .from('Library')
                    .select('*,Chats(*)')
                    .eq('libId', libId)
                    .order('id',{foreignTable:'Chats',ascending:true})
        setSearchResult(Library[0]);
    }


    useEffect(() => {
        //commenting this only in testing mode
        if (searchInputRecord?.Chats?.length==0) searchBraveFormat();
        else GetSearchRecords();
        setSearchResult(searchInputRecord);
    }, [searchInputRecord]);

    return (
        <div className="mt-7">
            {!searchResult?.Chats && <div>
                <div className="w-full h-5 bg-accent rounded-md animate-pulse"></div>
                <div className="w-1/2 h-5 bg-accent rounded-md animate-pulse mt-2"></div>
                <div className="w-[70%] h-5 bg-accent rounded-md animate-pulse mt-2"></div>
                </div>}
            {searchResult?.Chats?.map((chat,index)=>(
                <div key={index} className="mt-7">
                    <h2 className="font-md text-3xl line-clamp-2">{chat?.userSearchInput}</h2>
            <div className="flex items-center space-x-6 border-b border-gray-200 pb-2 mt-6">
                {tabs.map(({ label, icon: Icon, badge }) => (
                    <button
                        key={label}
                        onClick={() => setActiveTab(label)}
                        className={`flex items-center gap-1 relative text-sm font-medium text-gray-700 hover:text-black ${
                            activeTab === label ? 'text-black' : ''
                        }`}
                    >
                        <Icon className="w-4 h-4" />
                        <span>{label}</span>
                        {badge && (
                            <span className="ml-1 text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                                {badge}
                            </span>
                        )}
                        {activeTab === label && (
                            <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-black rounded"></span>
                        )}
                    </button>
                ))}

                <div className="ml-auto text-sm text-gray-500">
                    1 task <span className="ml-1"></span>
                </div>
            </div>
            <div>
                {activeTab === 'Answer' && <AnswerDisplay chat={chat} loadingSearch={loadingSearch} />}
                {activeTab === 'Images' && <ImageListTab chat={chat} />}
                {/* {activeTab === 'Videos' && <div>Videos Content</div>} */}
                {activeTab === 'Sources' && <SourceListTab chat={chat} />}
            </div>
            <hr className="my-5" />
            </div>
            ))}
            <div className="bg-white w-full border rounded-lg shadow-md p-3 px-5 justify-between flex 
            fixed bottom-6 max-w-md lg:max-w-xl xl:max-w-3xl">
                <input placeholder="ask anything" className="outline-none w-full" onChange={(e) => setUserInput(e.target.value)} />
                {userInput && <Button className="cursor-pointer" onClick={searchBraveFormat} 
                disabled={loadingSearch}
                >{loadingSearch?<Loader2Icon className="animate-spin" />:<Send />}</Button>}
            </div>
        </div>
    );
}

export default DisplayResult;
