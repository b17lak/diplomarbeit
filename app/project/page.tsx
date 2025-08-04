"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Download, Zap, Settings, BarChart } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export default function ProjectPage() {
  const { t } = useLanguage()
  const [modalOpen, setModalOpen] = useState(false)

  const features = [
    t("project.features.feature1"),
    t("project.features.feature2"),
    t("project.features.feature3"),
    t("project.features.feature4"),
    t("project.features.feature5"),
    t("project.features.feature6"),
  ]

  return (
    <div className="py-24 px-4 bg-gradient-to-br from-blue-50 via-primary-25 to-white">
      <div className="container max-w-6xl mx-auto space-y-24">
        {/* Header */}
        <div className="text-center space-y-6 animate-fade-in">
          <Badge variant="outline" className="border-primary-200 text-primary-700">
            <Zap className="w-3 h-3 mr-1" />
            Diploma Thesis Project
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-800 to-accent-600 bg-clip-text text-transparent">
            {t("project.title")}
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">{t("project.subtitle")}</p>
        </div>

        {/* Product Image */}
        <section className="max-w-xl mx-auto">
          <Card className="overflow-hidden border-none shadow-xl">
            <div className="flex justify-center items-center p-6">
              <div className="relative w-full max-w-sm aspect-[4/3]">
                <Image
                  src="/Baustelle.jpg"
                  alt="Achtung Bauarbeiten"
                  fill
                  className="object-contain rounded-md shadow-md"
                />
              </div>
            </div>
          </Card>
        </section>

        {/* Project Overview */}
        <section className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <Card className="border-primary-100/50 bg-gradient-to-br from-white to-primary-50/30 shadow-xl shadow-primary-500/10">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
                  <BarChart className="w-6 h-6 text-primary-600" />
                  {t("project.overview.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed text-slate-600">{t("project.overview.content")}</p>
              </CardContent>
            </Card>

            <Card className="border-primary-100/50 bg-gradient-to-br from-white to-accent-50/30 shadow-xl shadow-primary-500/10">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
                  <Settings className="w-6 h-6 text-accent-600" />
                  {t("project.technical.title")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed text-slate-600">{t("project.technical.content")}</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            {/* Device Features */}
            <Card className="border-primary-100/50 bg-gradient-to-br from-white to-primary-50/30 shadow-xl shadow-primary-500/10">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800">{t("project.features.title")}</CardTitle>
                <CardDescription className="text-slate-600">
                  Haupteigenschaften und Funktionen des Systems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3 group">
                      <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200">
                        <CheckCircle className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-sm leading-relaxed text-slate-600 group-hover:text-slate-800 transition-colors">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Downloads */}
            <Card className="border-primary-100/50 bg-gradient-to-br from-white to-accent-50/30 shadow-xl shadow-primary-500/10">
              <CardHeader>
                <CardTitle className="text-slate-800">Downloads & Links</CardTitle>
                <CardDescription className="text-slate-600">
                  Zusätzliche Ressourcen und Dokumentation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={() => setModalOpen(true)}
                  className="w-full justify-start gap-2 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 transition-all duration-300 hover:scale-105"
                  variant="default"
                >
                  <Download className="h-4 w-4" />
                  Technische Dokumentation (PDF)
                </Button>

                <Button
                  onClick={() => setModalOpen(true)}
                  className="w-full justify-start gap-2 border-accent-200 text-accent-700 hover:bg-accent-50 hover:border-accent-300 transition-all duration-300 bg-transparent"
                  variant="outline"
                >
                  <Download className="h-4 w-4" />
                  Präsentationsfolien
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Modal Popup */}
        <DownloadModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      </div>
    </div>
  )
}

// ✅ Modal-Komponente
function DownloadModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm w-full text-center space-y-4">
        <h2 className="text-xl font-semibold text-slate-800">Hinweis</h2>
        <p className="text-slate-600">Diese Funktion ist derzeit nicht möglich.</p>
        <Button onClick={onClose} className="mt-2 w-full">
          Schließen
        </Button>
      </div>
    </div>
  )
}
