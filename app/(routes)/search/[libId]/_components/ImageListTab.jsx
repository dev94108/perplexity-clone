import React from "react";
import Image from "next/image";
function ImageListTab({chat}) {
    return (
        <div className="flex gap-5 flex-wrap mt-6">
            {chat.searchResult.map((item,index)=>(
                <Image key={index} src={item?.thumbnail ? item.thumbnail : '/placeholder.png'} alt={item.title} width={200} height={200} 
                className="bg-accent rounded-xl"/>
            ))}
        </div>
    );
}

export default ImageListTab;
