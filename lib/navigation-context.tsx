"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export type ViewType = 
  | "home" 
  | "hakkimizda" 
  | "yapilanma" 
  | "gonullu" 
  | "iletisim" 
  | "gundem" 
  | "tarih" 
  | "hukuk" 
  | "sanat" 
  | "bilim" 
  | "saha"
  | "admin-login"
  | "admin-dashboard"
  | "admin-editor"

interface NavigationContextType {
  currentView: ViewType
  setCurrentView: (view: ViewType) => void
  isMenuOpen: boolean
  setIsMenuOpen: (open: boolean) => void
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [currentView, setCurrentView] = useState<ViewType>("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <NavigationContext.Provider value={{ currentView, setCurrentView, isMenuOpen, setIsMenuOpen }}>
      {children}
    </NavigationContext.Provider>
  )
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (context === undefined) {
    throw new Error("useNavigation must be used within a NavigationProvider")
  }
  return context
}
