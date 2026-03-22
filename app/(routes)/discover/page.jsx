"use client";
import React, { useEffect, useState } from "react";
import { Cpu, DollarSign, Globe, Palette, Star, Volleyball } from "lucide-react";
import axios from "axios";
import NewsCard from "./_components/NewsCard";
import { SEARCH_RESULT } from "@/services/Shared";

const options=[
    {
        title:'Top',
        icon:Star
    },
    {
        title:'Tech & Science',
        icon:Cpu  
    },
    {
        title:'Finance',
        icon:DollarSign
    },
    {
        title:'Art & Culture',
        icon:Palette
    },
    {
        title:'Sports',
        icon:Volleyball
    }
]

function Discover() {

    const [selectedOption, setSelectedOption] = useState('Top');
    const [latestNews, setLatestNews] = useState(SEARCH_RESULT?.web?.results);  //SEARCH_RESULT?.web?.results for testing

    // useEffect(() => {
    //    selectedOption && GetSearchResult();
    // }, [selectedOption]);

    const GetSearchResult = async () => {
        const result = await axios.post('/api/web-search-api',{
            searchInput:selectedOption + " Latest news and updates",
            searchType:'Search'
        })
        const webSearchResult=result?.data?.web?.results;
        setLatestNews(webSearchResult);
    }

    return (
        <div className="mt-20 px-10 md:px-20 lg:px-36 xl:px-56">
            <h2 
                className={`font-bold text-3xl flex gap-2 items-center`}>
                <Globe /> <span>Discover</span>
            </h2>
            <div className="flex mt-5">
                {options.map((item,index)=>(
                    <div 
                        key={index} 
                        onClick={() => setSelectedOption(item.title)}
                        className={`flex gap-1 p-1 px-3 hover:text-primary cursor-pointer rounded-full 
                        items-center ${selectedOption === item.title ? 'text-primary bg-accent' : ''}`}>
                        <item.icon className="w-4 h-4"/>
                        <h2 className="text-sm">{item.title}</h2>
                    </div>
                ))}
            </div>
            <div>
                {latestNews?.map((news,index)=>(
                    <NewsCard key={index} news={news} />
                ))}
            </div>
        </div>
    );
}

export default Discover;
