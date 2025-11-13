"use client"
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6"

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-neutral-200 mt-12">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 pt-8 pb-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-16 mb-10">
          {/* Left part */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-16 flex-1">
            <div>
              <h4 className="font-bold text-gray-900 text-sm uppercase mb-4 tracking-widest">
                Die OLB
              </h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Über uns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Karriere
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Medien
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Investor Relations
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 text-sm uppercase mb-4 tracking-widest">
                Services
              </h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Services & Aufträge
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Kontakt
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Ratgeber
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Glossar
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-gray-900 text-sm uppercase mb-4 tracking-widest">
                Onlinebanking
              </h4>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Banking im Web
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Banking per App
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Hilfebereich
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-green-700 hover:underline">
                    Sicherheit
                  </a>
                </li>
              </ul>
            </div>
          </div>
          {/* Right part - Social media and BIC */}
          <div className="flex flex-col items-end gap-5 min-w-[180px]">
            <div className="flex gap-4 mb-2">
              <a
                href="#"
                className="text-gray-500 hover:text-green-700 transition"
                aria-label="Facebook"
              >
                <FaFacebookF size={22} />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-green-700 transition"
                aria-label="Instagram"
              >
                <FaInstagram size={22} />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-green-700 transition"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn size={22} />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-green-700 transition"
                aria-label="YouTube"
              >
                <FaYoutube size={22} />
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-green-700 transition"
                aria-label="X (Twitter)"
              >
                <FaXTwitter size={22} />
              </a>
            </div>
            <div className="text-xs text-gray-600 font-semibold tracking-wider">
              BIC: OLBODEH2XXX
            </div>
          </div>
        </div>
        <div className="border-t border-neutral-200 pt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="text-xs text-gray-600 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <span
                className="bg-blue-600 text-white rounded px-2 py-0.5 text-[11px] font-bold"
                style={{ marginRight: 4 }}
              >
                © OLB 2025
              </span>
              <a href="#" className="hover:underline hover:text-green-700">
                Impressum
              </a>
              <span className="text-gray-300 px-2">|</span>
              <a href="#" className="hover:underline hover:text-green-700">
                Datenschutz
              </a>
              <span className="text-gray-300 px-2">|</span>
              <a href="#" className="hover:underline hover:text-green-700">
                Datenschutzeinstellungen
              </a>
              <span className="text-gray-300 px-2">|</span>
              <a href="#" className="hover:underline hover:text-green-700">
                Rechtliche Hinweise
              </a>
              <span className="text-gray-300 px-2">|</span>
              <a href="#" className="hover:underline hover:text-green-700">
                AGB
              </a>
            </span>
          </div>
          <div className="flex items-center gap-3 mt-2 md:mt-0">
            <a
              href="#"
              className="text-xs text-gray-600 hover:text-green-700 hover:underline"
            >
              Sitemap
            </a>
            <span className="hidden md:inline text-gray-300">|</span>
            <a
              href="#"
              className="text-xs text-gray-600 hover:text-green-700 hover:underline"
            >
              Barrierefreiheit
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
