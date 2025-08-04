"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, Globe } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import Image from "next/image"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { language, setLanguage, t } = useLanguage()

  const navItems = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    { href: "/sponsors", label: t("nav.sponsors") },
    { href: "/project", label: t("nav.project") },
  ]

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-primary-100/20 bg-white/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/90 shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-[1px]">
          <div className="relative w-20 h-20">
            <Image src="/Logo.png" alt="Octabar Logo" fill className="object-contain" />
          </div>
          <span className="font-extrabold text-xl tracking-tight">Octabar</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-all duration-200 hover:text-primary-600 ${
                pathname === item.href ? "text-primary-600 font-semibold" : "text-slate-600"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          {/* Language Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 hover:bg-primary-50 text-slate-600 hover:text-primary-600"
              >
                <Globe className="h-4 w-4" />
                {language.toUpperCase()}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setLanguage("de")}>Deutsch</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLanguage("en")}>English</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm" className="p-2">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-6 mt-8">
                <div className="flex items-center space-x-2 pb-4 border-b border-primary-100">
                  <div className="relative w-6 h-6">
                    <Image
                      src="/placeholder.svg?height=24&width=24"
                      alt="Octabar Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="font-bold text-lg">Octabar</span>
                </div>
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium transition-colors hover:text-primary py-3 px-4 rounded-lg ${
                      pathname === item.href
                        ? "text-primary bg-primary-50 border border-primary-200"
                        : "text-slate-600 hover:bg-primary-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}

                {/* Mobile Language Switcher */}
                <div className="pt-4 border-t border-primary-100">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-600 mb-3">Sprache / Language</p>
                    <div className="flex space-x-2">
                      <Button
                        variant={language === "de" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setLanguage("de")}
                        className="flex-1"
                      >
                        Deutsch
                      </Button>
                      <Button
                        variant={language === "en" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setLanguage("en")}
                        className="flex-1"
                      >
                        English
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
