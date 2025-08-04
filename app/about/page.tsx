"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, GraduationCap } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export default function AboutPage() {
  const { t } = useLanguage()

  const teamMembers = [
    { name: "Klaus Bielak", role: "Projektleiter", image: "/images/klaus-bielak.jpg" },
    { name: "Florian Fleischmann", role: "Stellv. Projektleiter", image: "/images/matze.jpg" },
    { name: "Julian Chmiel", role: "Projektmitarbeiter", image: "/images/Julian-Chmiel.jpg" },
    { name: "Erich Filgas", role: "Projektmitarbeiter", image: "/images/Erich-Filgas.jpg" },
    { name: "Andrej Nedeljkov", role: "Projektmitarbeiter", image: "/images/andrej.jpg" },
  ]

  return (
    <div className="py-24 px-4 bg-gradient-to-br from-blue-50 via-primary-25 to-white">
      <div className="container max-w-6xl mx-auto space-y-24">
        {/* Header */}
        <div className="text-center space-y-6 animate-fade-in">
          <Badge variant="outline" className="border-primary-200 text-primary-700">
            <Users className="w-3 h-3 mr-1" />
            Team & Institution
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-800 to-accent-600 bg-clip-text text-transparent pb-2">
            {t("about.title")}
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">{t("about.subtitle")}</p>
        </div>

        {/* Team Section */}
        <section className="space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-slate-800">{t("about.team.title")}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {teamMembers.map((member, index) => (
              <Card
                key={index}
                className="group text-center hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-2 border-primary-100/50 bg-white/80 backdrop-blur-sm"
              >
                <CardHeader className="pb-4">
                  <div className="relative w-40 h-40 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full opacity-20 group-hover:opacity-30 transition-opacity"></div>
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover rounded-full border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardTitle className="text-lg text-slate-800 group-hover:text-primary-700 transition-colors">
                    {member.name}
                  </CardTitle>
                  <CardDescription className="text-primary-600 font-medium">{member.role}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* School Section */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="outline" className="border-accent-200 text-accent-700">
              <GraduationCap className="w-3 h-3 mr-1" />
              Institution
            </Badge>
            <h2 className="text-4xl font-bold text-slate-800">{t("about.school.title")}</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Linke Spalte: Text + Logo */}
            <div className="space-y-6">
              <Card className="border-primary-100/50 bg-gradient-to-br from-white to-primary-50/30 shadow-xl shadow-primary-500/10">
                <CardContent className="p-8">
                  <p className="text-lg leading-relaxed text-slate-600">{t("about.school.content")}</p>
                </CardContent>
              </Card>

              <Card className="border-primary-100/50 bg-gradient-to-br from-white to-primary-50/30 shadow-xl shadow-primary-500/10 p-6 flex justify-center">
                <Image
                  src="/images/htl3r_logo.png"
                  alt="HTL Rennweg Logo"
                  width={400}
                  height={300}
                  className="object-contain"
                />
              </Card>
            </div>

            {/* Rechte Spalte: Google Maps */}
            <Card className="overflow-hidden border-primary-100/50 bg-gradient-to-br from-white to-primary-50/30 shadow-xl shadow-primary-500/10 h-full">
              <CardContent className="p-0 h-full">
                <div className="relative w-full h-full min-h-[400px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2659.6234567890!2d16.395264!3d48.1909975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x476d075e036ac393%3A0x9326dcbe2d63c038!2sHTL%20Rennweg!5e0!3m2!1sde!2sat!4v1640995200000!5m2!1sde!2sat"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0"
                    title="HTL Rennweg - Rennweg 89b, 1030 Wien"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
      </section>
      </div>
    </div>
  )
}
