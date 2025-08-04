"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Scale } from "lucide-react"

export default function ImpressumPage() {
  return (
    <div className="py-24 px-4 bg-gradient-to-br from-blue-50 via-primary-25 to-white">
      <div className="container max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-6 animate-fade-in">
          <Badge variant="outline" className="border-primary-200 text-primary-700">
            <Scale className="w-3 h-3 mr-1" />
            Legal
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-800 to-accent-600 bg-clip-text text-transparent">
            Impressum
          </h1>
        </div>

        {/* Content */}
        <Card className="border-primary-100/50 bg-gradient-to-br from-white to-primary-50/30 shadow-xl shadow-primary-500/10">
          <CardHeader>
            <CardTitle className="text-2xl text-slate-800">Angaben gemäß § 5 TMG</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8 text-slate-600">
            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Medieninhaber und Herausgeber:</h3>
              <p>
                Klaus Bielak
                <br />
                [IHRE ADRESSE]
                <br />
                [PLZ ORT]
                <br />
                Österreich
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Kontakt:</h3>
              <p>
                E-Mail: octabarteam@gmail.com

              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Bildungseinrichtung:</h3>
              <p>
                HTBLA Rennweg
                <br />
                Rennweg 89b
                <br />
                1030 Wien
                <br />
                Österreich
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Grundlegende Richtung:</h3>
              <p className="text-sm">
                Diese Website dient der Präsentation des Diplomarbeitsprojekts "Octabar" im Rahmen einer schulischen
                Ausbildung. Die Website informiert über das Projekt, das Team und bietet Kontaktmöglichkeiten für
                potenzielle Partner und Interessenten.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Anwendbares Recht:</h3>
              <p className="text-sm">
                Für diese Website gilt österreichisches Recht. Erfüllungsort und Gerichtsstand ist Wien, Österreich.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Haftungsausschluss:</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-slate-800">Haftung für Inhalte</h4>
                  <p className="text-sm">
                    Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
                    Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als
                    Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den
                    allgemeinen Gesetzen verantwortlich.
                  </p>
                </div>

                <div>
                  <h4 className="font-medium text-slate-800">Haftung für Links</h4>
                  <p className="text-sm">
                    Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss
                    haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte
                    der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-2">Urheberrecht</h3>
              <p className="text-sm">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem
                österreichischen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
                Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen
                Autors bzw. Erstellers.
              </p>
            </div>

            <div className="pt-4 border-t border-primary-100">
              <p className="text-sm text-slate-500">
                Dieses Impressum wurde für das Diplomarbeitsprojekt "Octabar" nach österreichischem Recht erstellt.
                <br />
                Stand: {new Date().toLocaleDateString("de-AT")}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
