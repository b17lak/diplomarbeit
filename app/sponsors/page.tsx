"use client"

import type React from "react"

import { useRef, useState } from "react"
import emailjs from "@emailjs/browser"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Hand, Send, Building, Mail, Loader2, XCircle } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/contexts/language-context"

export default function SponsoringPage() {
  const { t } = useLanguage()

  // --- EmailJS CONFIG -------------------------------------------------
  // 1. Erstellen Sie einen kostenlosen Account unter https://www.emailjs.com
  // 2. Verbinden Sie das Google-Konto `octabarteam@gmail.com`
  // 3. Erstellen Sie ein Template (z. B. "partnership_request")
  // 4. Tragen Sie Ihre IDs unten ein:
  const SERVICE_ID = "service_o29kynz"
  const TEMPLATE_ID = "template_8r5eu5j"
  const TEMPLATE_ID2 = "template_jexmulb"
  const USER_ID = "GSh_tgJ9s9JjVEg0e"
  // --------------------------------------------------------------------

  const formRef = useRef<HTMLFormElement | null>(null)
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  const sponsors = [
    { name: "MAKAvA", logo: "/images/MAKAvA.jpg" },
    { name: "Rapid Wien", logo: "/images/SK_Rapid.svg" },
    { name: "Kraus & Naimer", logo: "/images/KN_Logo.png" },
    { name: "Ströck", logo: "/images/stroeck.png" },
    { name: "PCBWay", logo: "/images/pcbway.png" },
    { name: "HappyLAB", logo: "/images/happylab.png" },
    { name: "Elektro Bielak", logo: "/images/elektro-bielak_final_Logotype.png" },
    { name: "Bürkert", logo: "/images/Burkert_Logo.svg.png" },
    { name: "Bittner Digital Consulting", logo: "/images/" },
  ]

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  if (!formRef.current) return
  setStatus("sending")

  try {
    // 1. Sende Nachricht an das Team
    await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID2, formRef.current, USER_ID)

    // 2. Extrahiere die Daten aus dem Formular
    const formData = new FormData(formRef.current)
    const data = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
    }

    // 3. Sende Auto-Reply an den Sponsor
    await emailjs.send(SERVICE_ID, TEMPLATE_ID, data, USER_ID)

    setStatus("success")
    formRef.current.reset()
  } catch (error) {
    console.error(error)
    setStatus("error")
  } finally {
    setTimeout(() => setStatus("idle"), 5000)
  }
}
  return (
    <div className="py-24 px-4 bg-gradient-to-br from-blue-50 via-primary-25 to-white">
      <div className="container max-w-6xl mx-auto space-y-24">
        {/* Header */}
        <div className="text-center space-y-6 animate-fade-in">
          <Badge variant="outline" className="border-primary-200 text-primary-700">
            <Hand className="w-3 h-3 mr-1" />
            Partnership
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-800 to-accent-600 bg-clip-text text-transparent">
            {t("sponsors.title")}
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">{t("sponsors.subtitle")}</p>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto text-slate-600">{t("sponsors.description")}</p>
        </div>

        {/* Contact Form */}
        <section className="max-w-2xl mx-auto px-4">
          <Card className="border-primary-100/50 bg-gradient-to-br from-white to-primary-50/30 shadow-xl shadow-primary-500/10">
            <CardHeader className="text-center bg-gradient-to-r from-primary-600 to-accent-600 text-white rounded-t-lg p-6 md:p-8">
              <CardTitle className="text-xl md:text-2xl flex items-center justify-center gap-2">
                <Mail className="w-5 h-5 md:w-6 md:h-6" />
                {t("form.title")}
              </CardTitle>
              <CardDescription className="text-primary-100 text-base md:text-lg">{t("form.subtitle")}</CardDescription>
            </CardHeader>
            <CardContent className="p-6 md:p-8">
              {status === "success" ? (
                <Feedback
                  icon={<CheckCircle className="h-10 w-10 text-green-600 md:h-12 md:w-12" />}
                  title="Nachricht gesendet!"
                  subtitle="Vielen Dank, wir melden uns bald."
                  color="green"
                />
              ) : status === "error" ? (
                <Feedback
                  icon={<XCircle className="h-10 w-10 text-red-600 md:h-12 md:w-12" />}
                  title="Fehler beim Senden"
                  subtitle="Bitte versuchen Sie es erneut."
                  color="red"
                />
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <Field id="firstName" name="firstName" label={t("form.name")} required />
                    <Field id="lastName" name="lastName" label={t("form.lastname")} required />
                  </div>

                  <Field
                    id="company"
                    name="company"
                    label={t("form.company")}
                    icon={<Building className="w-4 h-4" />}
                  />

                  <Field id="email" name="email" type="email" label={t("form.email")} required />

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-slate-700 font-medium text-sm md:text-base">
                      {t("form.message")}
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="border-primary-200 focus:border-primary-500 focus:ring-primary-500 min-h-[100px]"
                      placeholder="Erzählen Sie uns von Ihrem Interesse an einer Partnerschaft..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full bg-blue-gradient hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 hover:scale-105 h-12 md:h-14 text-base md:text-lg"
                    size="lg"
                  >
                    {status === "sending" ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4 mr-2" />
                    )}
                    {status === "sending" ? "Senden..." : t("form.send")}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Current Sponsors */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <Badge variant="outline" className="border-accent-200 text-accent-700">
              <Building className="w-3 h-3 mr-1" />
              Partners
            </Badge>
            <h2 className="text-4xl font-bold text-slate-800">Unsere aktuellen Partner</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sponsors.map((sponsor, index) => (
              <Card
                key={index}
                className="group text-center p-6 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-300 hover:-translate-y-2 border-primary-100/50 bg-white/80 backdrop-blur-sm"
              >
                <CardContent className="flex flex-col items-center space-y-4">
                  <div className="relative w-64 h-32 group-hover:scale-105 transition-transform duration-300">
                    <Image
                      src={sponsor.logo || "/placeholder.svg"}
                      alt={sponsor.name}
                      fill
                      className="object-contain ransition-all duration-300"
                    />
                  </div>
                  <h4 className="font-medium text-sm text-slate-700 group-hover:text-primary-600 transition-colors">
                    {sponsor.name}
                  </h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------- */
/* -------------------------  HELPER COMPONENTS  ----------------------- */
/* -------------------------------------------------------------------- */

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  icon?: React.ReactNode
}

function Field({ label, icon, ...props }: FieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={props.id} className="text-slate-700 font-medium flex items-center gap-2 text-sm md:text-base">
        {icon}
        {label}
      </Label>
      <Input {...props} className="border-primary-200 focus:border-primary-500 focus:ring-primary-500 h-11 md:h-12" />
    </div>
  )
}

function Feedback({
  icon,
  title,
  subtitle,
  color,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  color: "green" | "red"
}) {
  return (
    <div className="text-center py-8 md:py-12 space-y-4 md:space-y-6">
      <div
        className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto ${
          color === "green"
            ? "bg-gradient-to-br from-green-400 to-green-600"
            : "bg-gradient-to-br from-red-400 to-red-600"
        }`}
      >
        {icon}
      </div>
      <h3 className={`text-xl md:text-2xl font-semibold ${color === "green" ? "text-green-600" : "text-red-600"}`}>
        {title}
      </h3>
      <p className="text-slate-600">{subtitle}</p>
    </div>
  )
}
