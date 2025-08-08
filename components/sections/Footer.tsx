"use client"

import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: '회사소개', href: '#about' },
    { label: '서비스', href: '#services' },
    { label: '포트폴리오', href: '#portfolio' },
    { label: '문의하기', href: '#contact' },
  ]

  const services = [
    { label: '스마트 출결관리', href: '#services' },
    { label: 'e-Learning 분석', href: '#services' },
    { label: '근태관리 시스템', href: '#services' },
    { label: '맞춤형 솔루션', href: '#contact' },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <div className="text-2xl font-bold">
                가온
                <span className="text-blue-400 ml-2">Newgaon</span>
              </div>
            </div>

            <p className="text-slate-300 leading-relaxed mb-8 max-w-md">
              AI 기반 얼굴인식 기술로 교육, 출결, 근태관리의 혁신을 이끌어가는 
              기술 전문 기업입니다. 더 스마트하고 안전한 디지털 환경을 만들어갑니다.
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <span className="text-slate-300">031-281-3980</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <span className="text-slate-300">contact@newgaon.co.kr</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-0.5" />
                <span className="text-slate-300">
                  경기도 용인시 기흥구 용구대로 2469번길 164 280호
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">바로가기</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-slate-300 hover:text-blue-400 transition-colors duration-200 text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-white">서비스</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(service.href)}
                    className="text-slate-300 hover:text-blue-400 transition-colors duration-200 text-left"
                  >
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 pt-12 border-t border-slate-800">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">AI 얼굴인식 솔루션을 경험해보세요</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              가온의 혁신적인 기술로 여러분의 비즈니스를 한 단계 발전시켜보세요. 
              무료 상담과 맞춤형 제안을 받아보실 수 있습니다.
            </p>
            <button
              onClick={() => scrollToSection('#contact')}
              className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <span>무료 상담 신청</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-slate-400 text-sm">
              © {currentYear} 가온(Newgaon). All rights reserved.
            </div>

            <div className="flex items-center space-x-8 text-sm text-slate-400">
              <button 
                className="hover:text-blue-400 transition-colors"
                onClick={() => scrollToSection('#about')}
              >
                개인정보처리방침
              </button>
              <button 
                className="hover:text-blue-400 transition-colors"
                onClick={() => scrollToSection('#about')}
              >
                서비스 이용약관
              </button>
              <div className="flex items-center space-x-1">
                <span>Made with</span>
                <span className="text-red-400">❤️</span>
                <span>in Korea</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
