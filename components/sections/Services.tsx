"use client"

import { useEffect, useRef } from 'react'
import { GraduationCap, UserCheck, Clock, Shield, BarChart3, Users } from 'lucide-react'

export default function Services() {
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

  const services = [
    {
      icon: <UserCheck className="w-12 h-12" />,
      title: '스마트 출결관리',
      description: 'AI 얼굴인식을 통한 정확하고 빠른 출결 체크 시스템',
      features: [
        '실시간 얼굴 인식 및 출결 처리',
        '대량 인원 동시 처리 (1000명+)',
        '위변조 방지 및 보안 강화',
        '통계 및 리포트 자동 생성'
      ],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <GraduationCap className="w-12 h-12" />,
      title: 'e-Learning 학습분석',
      description: '온라인 교육 환경에서의 학습 집중도 및 참여도 분석',
      features: [
        '실시간 학습 집중도 모니터링',
        '감정 및 행동 패턴 분석',
        '개인 맞춤형 학습 가이드',
        'LMS 연동 및 데이터 분석'
      ],
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: '지능형 근태관리',
      description: '기업 및 기관의 효율적인 근무시간 및 출입 관리',
      features: [
        '무인 출입 통제 시스템',
        '근무시간 자동 집계',
        '이상 행동 감지 및 알림',
        '다양한 HR 시스템 연동'
      ],
      color: 'from-purple-500 to-pink-500'
    }
  ]

  const additionalFeatures = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: '강화된 보안',
      description: '개인정보 보호 및 데이터 암호화'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: '실시간 분석',
      description: '즉시 확인 가능한 통계 및 리포트'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: '대용량 처리',
      description: '수천명 동시 처리 가능'
    }
  ]

  return (
    <section id="services" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              혁신적인 
              <span className="text-blue-600 ml-2">AI 솔루션</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              가온의 첨단 얼굴인식 기술로 교육, 출결, 근태관리의 디지털 혁신을 경험하세요.
              정확하고 안전한 AI 솔루션이 여러분의 업무를 더욱 스마트하게 만들어드립니다.
            </p>
          </div>

          {/* Main Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="group fade-in-up service-card bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {/* Service Header */}
                <div className={`bg-gradient-to-r ${service.color} p-8 text-white`}>
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-white/90 leading-relaxed">{service.description}</p>
                </div>

                {/* Service Features */}
                <div className="p-8">
                  <h4 className="text-lg font-semibold text-slate-800 mb-4">주요 기능</h4>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-slate-600 leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="px-8 pb-8">
                  <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-lg font-semibold transition-colors duration-200">
                    자세히 알아보기
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Features */}
          <div className="fade-in-up">
            <h3 className="text-3xl font-bold text-slate-800 text-center mb-12">
              왜 가온의 솔루션을 선택해야 할까요?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {additionalFeatures.map((feature, index) => (
                <div 
                  key={index}
                  className="text-center p-8 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl border border-slate-100"
                >
                  <div className="text-blue-600 mb-4 flex justify-center">{feature.icon}</div>
                  <h4 className="text-xl font-semibold text-slate-800 mb-3">{feature.title}</h4>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              ))}
            </div>

            {/* Process Flow */}
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-12 text-center">
              <h3 className="text-2xl font-bold text-slate-800 mb-8">간단한 도입 프로세스</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                  { step: '01', title: '상담 및 분석', desc: '현황 파악 및 니즈 분석' },
                  { step: '02', title: '맞춤형 설계', desc: '환경에 최적화된 시스템 설계' },
                  { step: '03', title: '구축 및 테스트', desc: '시스템 구축 및 성능 검증' },
                  { step: '04', title: '운영 및 지원', desc: '24/7 모니터링 및 기술지원' },
                ].map((process, index) => (
                  <div key={index} className="relative">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                      <div className="text-3xl font-bold text-blue-600 mb-3">{process.step}</div>
                      <h4 className="text-lg font-semibold text-slate-800 mb-2">{process.title}</h4>
                      <p className="text-slate-600 text-sm">{process.desc}</p>
                    </div>
                    {index < 3 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-blue-300" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
