"use client"

import { useState, useEffect } from 'react'
import { Brain, Users, Shield, ArrowRight } from 'lucide-react'

export default function Hero() {
  const [currentText, setCurrentText] = useState('')
  const fullText = 'AI 얼굴인식으로 스마트한 출결관리를'

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setCurrentText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 100)

    return () => clearInterval(timer)
  }, [])

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: '정확도 99.5%',
      description: 'AI 딥러닝 기술'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: '동시 인식',
      description: '다중 얼굴 처리'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: '보안 강화',
      description: '개인정보 보호'
    }
  ]

  const scrollToContact = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: "url('https://page.gensparksite.com/v1/base64_upload/5e08ccd7b84c99c0828b2865906380d1')"
        }}
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/85 to-slate-900/90" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
            <span className="block mb-2">{currentText}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              혁신하다
            </span>
            <span className="inline-block w-1 h-12 md:h-16 bg-blue-500 ml-2 typing-animation" />
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-8 text-slate-300 leading-relaxed">
            <strong className="text-blue-400">가온(Newgaon)</strong>의 첨단 AI 기술로 
            <br className="hidden md:block" />
            교육·출결·근태 관리의 새로운 표준을 만들어갑니다
          </p>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group"
              >
                <div className="text-blue-400 mb-3 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-300 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={scrollToContact}
              className="group bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center space-x-2 hover:shadow-2xl hover:shadow-blue-500/25"
            >
              <span>무료 상담 신청</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>

            <button
              onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-2 border-white/30 hover:border-white text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:bg-white/10"
            >
              회사 소개 보기
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-3xl font-bold text-blue-400 mb-2">99.5%</div>
              <div className="text-sm text-slate-400">인식 정확도</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold text-blue-400 mb-2">0.3초</div>
              <div className="text-sm text-slate-400">인식 속도</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold text-blue-400 mb-2">1000+</div>
              <div className="text-sm text-slate-400">동시 처리</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold text-blue-400 mb-2">24/7</div>
              <div className="text-sm text-slate-400">모니터링</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-transparent rounded-full" />
          <span className="text-sm text-slate-400">Scroll</span>
        </div>
      </div>
    </section>
  )
}
