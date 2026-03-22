import Image from "next/image";
import {Button} from "@/components/ui/button";
import ChatInputBox from "./_components/ChatInputBox";
export default function Home() {
  return (
    <div className="w-full">
      <ChatInputBox></ChatInputBox>
    </div>
  );
}
