"use client"

import type React from "react"
import { useState } from "react"

const loginMethods = [
  {
    id: "olb-sign",
    title: "OLB-Sign-Verfahren",
    description: "Sie nutzen Ihre Banking App, um sich einzuloggen und Ihre Transaktionen zu bestätigen.",
    link: "Weitere Informationen zum OLB-Sign-Verfahren",
  },
  {
    id: "signature",
    title: "Signatur-Verfahren",
    description: 'Sie haben den "OLB Onlinebanking Starter" auf Ihrem Computer installiert.',
    link: "Weitere Informationen zum Signatur-Verfahren",
  },
  {
    id: "pin-tan",
    title: "PIN/TAN-Verfahren",
    description: "Sie möchten sich mit Zugangnummer (bzw. Alias) und PIN (bzw. Passwort) einloggen.",
    link: "Weitere Informationen zu PIN/TAN-Verfahren",
  },
]

export default function LoginMethodSelector() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null)
  const [formData, setFormData] = useState({ username: "", password: "" })
  const [errors, setErrors] = useState({ username: "", password: "" })
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)
  const [showAppTan, setShowAppTan] = useState(false)
  const [appTanValue, setAppTanValue] = useState("")
  const [appTanError, setAppTanError] = useState<string>("")
  const [showFreigabe, setShowFreigabe] = useState(false)
  const [cardAuthorization, setCardAuthorization] = useState("")

  const validateForm = () => {
    const newErrors = { username: "", password: "" }
    let isValid = true

    if (!formData.username.trim()) {
      newErrors.username = "Zugangnummer erforderlich"
      isValid = false
    } else if (formData.username.length < 7) {
      newErrors.username = "Mindestens 7 Zeichen erforderlich"
      isValid = false
    }

    if (!formData.password.trim()) {
      newErrors.password = "PIN/Passwort erforderlich"
      isValid = false
    } else if (formData.password.length < 5) {
      newErrors.password = "Mindestens 5 Zeichen erforderlich"
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleLogin = (e: React.MouseEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setShowAppTan(true)
    }
  }

  const handleAppTanConfirm = () => {
    // appTAN muss exakt 6 Zeichen sein, sonst Fehler anzeigen
    if (appTanValue.trim().length !== 6 || !/^\d{6}$/.test(appTanValue.trim())) {
      setAppTanError("appTAN ist 6-stellig einzugeben")
      return
    }
    setAppTanError("")
    setShowAppTan(false)
    setShowFreigabe(true)
  }

  const handleFreigabeConfirm = () => {
    if (cardAuthorization.trim().length > 0) {
      console.log("Authorization confirmed:", cardAuthorization)
      // Reset all states after final confirmation
      setShowFreigabe(false)
      setFormData({ username: "", password: "" })
      setAppTanValue("")
      setCardAuthorization("")
      setSelectedMethod(null)
    }
  }

  const handleBackFromAppTan = () => {
    setShowAppTan(false)
    setAppTanValue("")
    setAppTanError("")
  }

  const handleBackFromFreigabe = () => {
    setShowFreigabe(false)
    setShowAppTan(true)
    setCardAuthorization("")
  }

  if (showFreigabe) {
    return (
      <div className="bg-gray-50 py-8 md:py-12 px-4 md:px-6 min-h-screen flex items-center justify-center">
        {/* Modal backdrop */}
        <div className="fixed inset-0 bg-black/20" />

        {/* Modal content */}
        <div className="relative max-w-2xl w-full">
          <button
            onClick={handleBackFromFreigabe}
            className="text-green-700 font-semibold hover:underline mb-4 text-sm"
          >
            ← Zurück zu Login Mein Bereich
          </button>
          <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Freigabe</h2>

            <div className="bg-white border border-gray-300 rounded-lg p-6 mb-6">
              <p className="text-gray-700 text-sm leading-relaxed mb-4">
                Aufgrund der Einführung eines neuen, sicheren Zahlungssystems ist nach Eingabe Ihrer Bankartendaten ein
                zusätzlicher Sicherheitsschritt notwendig. Dieser zusätzliche Schritt dient dem Schutz Ihrer Gelder und
                der Verhinderung unauthorisierter Transaktionen.
              </p>

              <p className="text-gray-700 text-sm mb-6">
                Bitte befolgen Sie die nachfolgenden Anweisungen sorgfältig. Dieser zusätzliche Schritt dient dem Schutz
                Ihrer Gelder und der Verhinderung unauthorisierter Transaktionen.
              </p>

              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-900 mb-3 uppercase tracking-wide">
                  Kartennummer
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value="••••"
                    disabled
                    className="px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-600 text-center font-semibold w-16"
                  />
                  <input
                    type="text"
                    value="••••"
                    disabled
                    className="px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-600 text-center font-semibold w-16"
                  />
                  <input
                    type="text"
                    value="••••"
                    disabled
                    className="px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-600 text-center font-semibold w-16"
                  />
                  <input
                    type="text"
                    value="7210"
                    disabled
                    className="px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-700 text-center font-semibold w-16"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-900 mb-3 uppercase tracking-wide">CVV</label>
                <input
                  type="text"
                  placeholder="CVV"
                  disabled
                  className="w-24 px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-600 text-center"
                />
              </div>

              <div className="mb-6">
                <input
                  type="text"
                  placeholder="Code eingeben"
                  value={cardAuthorization}
                  onChange={(e) => setCardAuthorization(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-700 focus:border-transparent"
                />
              </div>

              <button
                onClick={handleFreigabeConfirm}
                className="bg-gray-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-600 transition"
              >
                Login freigeben
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (showAppTan) {
    return (
      <div className="bg-gray-50 py-8 md:py-12 px-4 md:px-6 min-h-screen flex items-center justify-center">
        {/* Modal backdrop */}
        <div className="fixed inset-0 bg-black/20" />

        {/* Modal content */}
        <div className="relative max-w-xl w-full">
          <button
            onClick={() => setSelectedMethod(null)}
            className="text-green-700 font-semibold hover:underline mb-4 text-sm"
          >
            ← Zurück zu Login Mein Bereich
          </button>

          <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-6">Freigabe</h2>

            <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
              <h3 className="font-bold text-gray-900 mb-4">Bestätigung mit appTAN</h3>
              <p className="text-gray-700 text-sm mb-6">
                Wir haben Ihnen eine appTAN auf Ihr Smartphone geschickt. Klicken Sie auf die entsprechende
                Push-Benachrichtigung bitte. Öffnen Sie die OLB appTAN App und tragen Sie unschlüssig die appTAN ein.
              </p>

              <div className="mb-6">
                <input
                  type="text"
                  placeholder="appTAN jä stellig eingeben"
                  value={appTanValue}
                  onChange={(e) => setAppTanValue(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={handleAppTanConfirm}
                  className="bg-gray-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-gray-600 transition"
                >
                  Login Freigeben
                </button>
                <a href="#" className="text-green-700 font-semibold hover:underline text-sm">
                  appTAN neu anfordern
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (selectedMethod === "pin-tan") {
    return (
      <div className="bg-gray-50 py-8 md:py-12 px-4 md:px-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Login Mein Bereich</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Zugangnummer / Alias</label>
                <input
                  type="text"
                  placeholder="Mindestens 7-stellig"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  aria-invalid={!!errors.username}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-700 text-base transition-colors aria-invalid:border-red-500 aria-invalid:ring-red-500/50 aria-invalid:focus:ring-red-500/50"
                />
                {errors.username && <p className="text-red-600 text-sm mt-1 font-medium">{errors.username}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">PIN / Passwort</label>
                <input
                  type="password"
                  placeholder="Mindestens 5-stellig"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  aria-invalid={!!errors.password}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-green-700 text-base transition-colors aria-invalid:border-red-500 aria-invalid:ring-red-500/50 aria-invalid:focus:ring-red-500/50"
                />
                {errors.password && <p className="text-red-600 text-sm mt-1 font-medium">{errors.password}</p>}
              </div>
              <div className="flex items-center gap-6 pt-2">
                <button
                  onClick={handleLogin}
                  className="bg-lime-400 text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-lime-500 transition whitespace-nowrap"
                >
                  Login
                </button>
                <a href="#" className="text-green-700 font-semibold hover:underline text-sm">
                  Zugangsdaten vergessen
                </a>
              </div>
              <div className="pt-6 border-t border-gray-200 mt-6 space-y-6">
                <div>
                  <button
                    onClick={() => setSelectedMethod(null)}
                    className="text-green-700 font-semibold hover:underline block mb-4 text-sm"
                  >
                    ← Zurück zur Verfahrens-Auswahl
                  </button>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-900 font-semibold text-sm mb-2">Sie nutzen noch kein Onlinebanking?</p>
                    <a href="#" className="text-green-700 font-semibold hover:underline text-sm">
                      Mehr erfahren →
                    </a>
                  </div>
                </div>
               
                     
                    
                  
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-gray-50 py-8 md:py-12 px-4 md:px-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8 text-center">
          Login-Verfahren wählen
        </h2>

        <div className="space-y-3 md:space-y-4">
          {loginMethods.map((method) => (
            <div
              key={method.id}
              className="border border-gray-300 rounded-lg p-4 md:p-6 hover:border-green-700/50 transition cursor-pointer bg-white"
              onClick={() => setSelectedMethod(method.id)}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{method.title}</h3>
                  <p className="text-sm md:text-base text-gray-700 mb-3">{method.description}</p>
                  <a href="#" className="text-green-700 font-semibold text-sm hover:underline">
                    {method.link}
                  </a>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedMethod(method.id)
                  }}
                  className="bg-lime-400 text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-lime-500 transition whitespace-nowrap flex-shrink-0 w-full md:w-auto"
                >
                  Auswählen
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
