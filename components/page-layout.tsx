"use client"

import { SidebarNav } from "./sidebar-nav"
import type { ReactNode } from "react"

interface PageLayoutProps {
  children: ReactNode
  title: string
  showBackButton?: boolean
  backHref?: string
  headerActions?: ReactNode
}

export function PageLayout({ children, title, headerActions }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar Navigation */}
      <SidebarNav />

      {/* Main Content - with left margin for sidebar */}
      <div className="ml-56 transition-all duration-300">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
            {headerActions}
          </div>
        </header>

        {/* Page Content */}
        <main>{children}</main>
      </div>
    </div>
  )
}
