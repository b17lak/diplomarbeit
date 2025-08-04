"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield } from "lucide-react"

export default function DatenschutzPage() {
  return (
    <div className="py-24 px-4 bg-gradient-to-br from-blue-50 via-primary-25 to-white">
      <div className="container max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-6 animate-fade-in">
          <Badge variant="outline" className="border-primary-200 text-primary-700">
            <Shield className="w-3 h-3 mr-1" />
            Privacy
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-800 to-accent-600 bg-clip-text text-transparent">
            Datenschutzerklärung
          </h1>
        </div>

        {/* Content */}
        <Card className="border-primary-100/50 bg-gradient-to-br from-white to-primary-50/30 shadow-xl shadow-primary-500/10">
          <CardHeader>
            <CardTitle className="text-2xl text-slate-800">Datenschutz</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8 text-slate-600">
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">1. Datenschutz auf einen Blick</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-slate-800">Allgemeine Hinweise</h4>
                  <p className="text-sm">
                    Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen
                    Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen
                    Sie persönlich identifiziert werden können.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">2. Datenerfassung auf dieser Website</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-slate-800">
                    Wer ist verantwortlich für die Datenerfassung auf dieser Website?
                  </h4>
                  <p className="text-sm">
                    Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten
                    können Sie dem Impressum dieser Website entnehmen.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium text-slate-800">Wie erfassen wir Ihre Daten?</h4>
                  <p className="text-sm">
                    Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z.B.
                    um Daten handeln, die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch oder nach
                    Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">3. Hosting</h3>
              <p className="text-sm">
                Diese Website wird bei Easyname gehostet. Der Anbieter ist die Easyname GmbH, Lambergasse 4, 1120 Wien,
                Österreich. Wenn Sie diese Website besuchen, erfasst Easyname verschiedene Logfiles inklusive Ihrer
                IP-Adressen.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">4. Kontaktformular</h3>
              <p className="text-sm">
                Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular
                inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall
                von Anschlussfragen bei uns gespeichert.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">5. Ihre Rechte</h3>
              <div className="space-y-2 text-sm">
                <p>Sie haben jederzeit das Recht:</p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten zu erhalten</li>
                  <li>Berichtigung unrichtiger personenbezogener Daten zu verlangen</li>
                  <li>Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen</li>
                  <li>Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen</li>
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-primary-100">
              <p className="text-sm text-slate-500">
                Diese Datenschutzerklärung wurde für das Diplomarbeitsprojekt "Octabar" erstellt.
                <br />
                Stand: {new Date().toLocaleDateString("de-DE")}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
