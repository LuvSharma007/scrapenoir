"use client"
import { createContext, useContext } from "react"
import {useUser} from "../../hooks/useUser"

type UserContextType = ReturnType<typeof useUser>

const UserContext = createContext<UserContextType | undefined>(undefined)

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const userState = useUser()

  return (
    <UserContext.Provider value={userState}>
      {children}
    </UserContext.Provider>
  )
}

export function useUserContext(): UserContextType {
  const context = useContext(UserContext)

  if (!context) {
    throw new Error("useUserContext must be used inside SourcesProvider")
  }

  return context
}