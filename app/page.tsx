"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cog, Monitor, Package, Users, ArrowRight, Sparkles, Settings, BarChart } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export default function HomePage() {
  const { t } = useLanguage()

  const features = [
    {
      icon: Package,
      title: t("home.features.feature1.title"),
      description: t("home.features.feature1.description"),
      gradient: "from-primary-500 to-primary-600",
    },
    {
      icon: Settings,
      title: t("home.features.feature2.title"),
      description: t("home.features.feature2.description"),
      gradient: "from-accent-500 to-accent-600",
    },
    {
      icon: Cog,
      title: t("home.features.feature3.title"),
      description: t("home.features.feature3.description"),
      gradient: "from-primary-600 to-primary-700",
    },
    {
      icon: Monitor,
      title: t("home.features.feature4.title"),
      description: t("home.features.feature4.description"),
      gradient: "from-accent-600 to-primary-600",
    },
    {
      icon: BarChart,
      title: t("home.features.feature5.title"),
      description: t("home.features.feature5.description"),
      gradient: "from-primary-700 to-accent-700",
    },
    {
      icon: Users,
      title: t("home.features.feature6.title"),
      description: t("home.features.feature6.description"),
      gradient: "from-accent-700 to-primary-800",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-primary-25 to-white"></div>
        <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-br from-primary-200/30 to-accent-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-gradient-to-tr from-accent-200/30 to-primary-200/30 rounded-full blur-3xl"></div>

        <div className="container max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="space-y-6 md:space-y-8 animate-fade-in text-center lg:text-left">
              <div className="space-y-4 md:space-y-6">
                <Badge
                  variant="secondary"
                  className="w-fit mx-auto lg:mx-0 bg-primary-100 text-primary-700 border-primary-200 hover:bg-primary-200 transition-colors"
                >
                  <Sparkles className="w-3 h-3 mr-1" />
                  Diploma Thesis 2025-2026
                </Badge>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight bg-gradient-to-r from-primary-800 via-primary-600 to-accent-600 bg-clip-text text-transparent leading-tight">
                  OCTABAR - Smart Mix. Smart Serve. Smart Future
                </h1>
                <p className="text-lg md:text-xl lg:text-2xl text-slate-600 font-medium">{t("home.hero.subtitle")}</p>
                <p className="text-base md:text-lg leading-relaxed text-slate-600 max-w-xl mx-auto lg:mx-0">
                  {t("home.hero.description")}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-blue-gradient hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 hover:scale-105 group w-full sm:w-auto"
                  asChild
                >
                  <Link href="/project">
                    {t("home.hero.cta")}
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary-200 text-primary-700 hover:bg-primary-50 hover:border-primary-300 transition-all duration-300 bg-transparent w-full sm:w-auto"
                  asChild
                >
                  <Link href="/about">{t("home.hero.learnMore")}</Link>
                </Button>
              </div>
            </div>
            <div className="relative animate-fade-in order-first lg:order-last">
              <div className="relative max-w-md mx-auto lg:max-w-none">
                {/* Decorative elements - smaller on mobile */}
                <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4 w-16 h-16 md:w-24 md:h-24 bg-gradient-to-br from-primary-400 to-accent-500 rounded-xl md:rounded-2xl opacity-20 rotate-12"></div>
                <div className="absolute -bottom-2 -left-2 md:-bottom-4 md:-left-4 w-20 h-20 md:w-32 md:h-32 bg-gradient-to-br from-accent-400 to-primary-500 rounded-xl md:rounded-2xl opacity-20 -rotate-12"></div>

                <div className="aspect-square relative rounded-2xl md:rounded-3xl overflow-hidden bg-gradient-to-br from-primary-100 to-accent-100 shadow-xl md:shadow-2xl shadow-primary-500/20 border border-primary-200/50">
                  <Image
                  src="/Baustelle.jpg"
                  alt="Achtung Bauarbeiten"
                  fill
                  className="object-contain rounded-md shadow-md"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/20 to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 px-4 bg-gradient-to-b from-blue-50/50 to-primary-50/30">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center space-y-4 md:space-y-6 mb-12 md:mb-20">
            <Badge variant="outline" className="border-primary-200 text-primary-700">
              Innovation
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary-800 to-accent-600 bg-clip-text text-transparent px-4">
              {t("home.features.title")}
            </h2>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto px-4">{t("home.features.subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-2 border-primary-100/50 bg-white/80 backdrop-blur-sm"
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`mx-auto w-14 h-14 md:w-16 md:h-16 bg-gradient-to-br ${feature.gradient} rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="h-6 w-6 md:h-8 md:w-8 text-white" />
                  </div>
                  <CardTitle className="text-lg md:text-xl text-slate-800 group-hover:text-primary-700 transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-600 leading-relaxed text-sm md:text-base text-center">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-gradient"></div>
        {/* Decorative tiled pattern */}
        <div
          className={
            'absolute inset-0 bg-[url("data:image/svg+xml,%3Csvg%20width%3D%2760%27%20height%3D%2760%27%20viewBox%3D%270%200%2060%2060%27%20xmlns%3D%27http://www.w3.org/2000/svg%27%3E%3Cg%20fill%3D%27none%27%20fill-rule%3D%27evenodd%27%3E%3Cg%20fill%3D%27%23ffffff%27%20fill-opacity%3D%270.05%27%3E%3Ccircle%20cx%3D%2730%27%20cy%3D%2730%27%20r%3D%272%27/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")]'
          }
        />

        <div className="container max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Bereit für die Zukunft der Getränkeausgabe?</h2>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            Entdecken Sie unser innovatives OCTABAR-System und erfahren Sie mehr über unsere modulare Lösung.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary-700 hover:bg-primary-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              asChild
            >
              <Link href="/project">Projekt Details</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary-700 transition-all duration-300 bg-transparent"
              asChild
            >
              <Link href="/sponsors">Unsere Partner</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
