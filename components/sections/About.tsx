"use client"

import { useEffect, useRef } from 'react'
import { Building2, Users, Award, Target } from 'lucide-react'

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll('.fade-in-up')
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('visible')
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const stats = [
    { icon: <Building2 className="w-8 h-8" />, value: '2019', label: '설립년도' },
    { icon: <Users className="w-8 h-8" />, value: '500+', label: '누적 고객사' },
    { icon: <Award className="w-8 h-8" />, value: '50+', label: '프로젝트 완료' },
    { icon: <Target className="w-8 h-8" />, value: '99.5%', label: '고객 만족도' },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              AI 얼굴인식 기술의 
              <span className="text-blue-600 ml-2">선도기업</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              가온은 첨단 인공지능 기술을 바탕으로 얼굴인식 솔루션을 개발하는 전문 기업입니다. 
              교육, 출결, 근태관리 분야에서 혁신적인 서비스를 제공하며, 고객의 성공을 함께 만들어갑니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="fade-in-up">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">우리의 미션</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  AI 기반 얼굴인식 기술로 일상의 불편함을 해결하고, 
                  더 스마트하고 안전한 디지털 환경을 만들어 나갑니다.
                </p>
              </div>

              <div className="fade-in-up">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">핵심 가치</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                    <div>
                      <h4 className="font-semibold text-slate-800">정확성</h4>
                      <p className="text-slate-600">99.5% 이상의 높은 인식 정확도</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                    <div>
                      <h4 className="font-semibold text-slate-800">보안</h4>
                      <p className="text-slate-600">개인정보 보호를 위한 강화된 보안 시스템</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                    <div>
                      <h4 className="font-semibold text-slate-800">혁신</h4>
                      <p className="text-slate-600">지속적인 기술 발전과 서비스 개선</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="fade-in-up">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h4 className="font-semibold text-slate-800 mb-3">회사 정보</h4>
                  <div className="space-y-2 text-slate-600">
                    <p><strong>주소:</strong> 경기도 용인시 기흥구 용구대로 2469번길 164 280호</p>
                    <p><strong>전화:</strong> 031-281-3980</p>
                    <p><strong>웹사이트:</strong> www.newgaon.co.kr</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Stats */}
            <div className="fade-in-up">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div 
                    key={index} 
                    className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="text-blue-600 mb-4 flex justify-center">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-slate-800 mb-2">{stat.value}</div>
                    <div className="text-slate-600 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Company Image Placeholder */}
              <div className="mt-8 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 text-center">
                <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-6xl text-blue-400">🏢</div>
                </div>
                <h4 className="text-lg font-semibold text-slate-800 mb-2">가온 본사</h4>
                <p className="text-slate-600">최첨단 기술로 더 나은 미래를 만들어갑니다</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
