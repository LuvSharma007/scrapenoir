"use client"
import InputField from "@/components/InputField";
import Mainchat from "@/components/Mainchat";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useUserData } from "@/hooks/useUser";

export default function ChatPage() {

  const pathName = usePathname()
  const searchParams = useSearchParams()
  const sourceId = searchParams.get("source")
  const router = useRouter()

  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex-1 overflow-y-auto w-full">
        <div className="max-w-3xl mx-auto w-full">
            <Mainchat />
        </div>
      </div>
      
      <div className="flex-shrink-0 w-full bg-background">
        <InputField />
      </div>
    </div>
  )
}
