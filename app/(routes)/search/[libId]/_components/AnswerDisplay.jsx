import React from "react";
import Image from "next/image";
import SourceList from "./SourceList";
import DisplaySummary from "./DisplaySummary";
function AnswerDisplay({ chat ,loadingSearch}) {
    return (
        <div>
            <div className="">
                <SourceList webResult={chat?.searchResult} loadingSearch={loadingSearch} />
                <DisplaySummary aiResp={chat?.aiResp} />
            </div>
        </div>
    );
}

export default AnswerDisplay;
