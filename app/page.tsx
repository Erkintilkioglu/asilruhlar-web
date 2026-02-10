"use client"

import { useEffect } from "react"
import { NavigationProvider, useNavigation } from "@/lib/navigation-context"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FeaturedToast } from "@/components/featured-toast"
import { LandingView } from "@/components/views/landing-view"
import { AboutView } from "@/components/views/about-view"
import { StructureView } from "@/components/views/structure-view"
import { VolunteerView } from "@/components/views/volunteer-view"
import { ContactView } from "@/components/views/contact-view"
import { CategoryView } from "@/components/views/category-view"
import { AdminLoginView } from "@/components/views/admin-login-view"
import { AdminDashboardView } from "@/components/views/admin-dashboard-view"
import { AdminEditorView } from "@/components/views/admin-editor-view"

function AppContent() {
  const { currentView } = useNavigation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    })
  }, [currentView])

  const renderView = () => {
    switch (currentView) {
      case "home":
        return <LandingView />
      case "hakkimizda":
        return <AboutView />
      case "yapilanma":
        return <StructureView />
      case "gonullu":
        return <VolunteerView />
      case "iletisim":
        return <ContactView />
      case "gundem":
      case "tarih":
      case "hukuk":
      case "sanat":
      case "bilim":
      case "saha":
        return <CategoryView category={currentView} />
      case "admin-login":
        return <AdminLoginView />
      case "admin-dashboard":
        return <AdminDashboardView />
      case "admin-editor":
        return <AdminEditorView />
      default:
        return <LandingView />
    }
  }

  // Check if we're in admin views (no navbar/footer needed)
  const isAdminView = currentView.startsWith("admin")

  if (isAdminView) {
    return <main className="min-h-screen">{renderView()}</main>
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      {renderView()}
      <Footer />
      <FeaturedToast />
    </main>
  )
}

export default function Home() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  )
}
