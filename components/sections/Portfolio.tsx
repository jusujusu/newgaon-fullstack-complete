"use client"

import { useState, useEffect, useRef } from 'react'
import { ExternalLink, Calendar, Users, Award } from 'lucide-react'

export default function Portfolio() {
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

  const portfolioItems = [
    {
      id: '1',
      title: '대학교 스마트 출결관리 시스템',
      description: '5,000명 이상의 학생을 대상으로 하는 대규모 출결관리 시스템 구축',
      image: 'https://page.gensparksite.com/v1/base64_upload/5e08ccd7b84c99c0828b2865906380d1',
      category: '교육',
      technologies: ['AI 얼굴인식', 'Cloud Computing', 'Mobile App', 'LMS 연동'],
      stats: { users: '5,000+', accuracy: '99.7%', period: '2023.03-2023.08' },
      link: '#'
    },
    {
      id: '2',
      title: '정부기관 e-Learning 집중도 분석',
      description: '공무원 교육 프로그램의 학습 효과 극대화를 위한 AI 기반 분석 시스템',
      image: 'https://page.gensparksite.com/v1/base64_upload/5e08ccd7b84c99c0828b2865906380d1',
      category: '정부',
      technologies: ['감정 분석', 'Real-time Processing', 'Data Analytics', 'Dashboard'],
      stats: { users: '2,000+', accuracy: '99.2%', period: '2023.06-2023.10' },
      link: '#'
    },
    {
      id: '3',
      title: '대기업 근태관리 통합 솔루션',
      description: '다중 사업장을 가진 대기업의 통합 근태관리 및 보안 시스템',
      image: 'https://page.gensparksite.com/v1/base64_upload/5e08ccd7b84c99c0828b2865906380d1',
      category: '기업',
      technologies: ['Access Control', 'HR Integration', 'Multi-site', 'API Gateway'],
      stats: { users: '10,000+', accuracy: '99.8%', period: '2023.01-2023.07' },
      link: '#'
    },
    {
      id: '4',
      title: '의료기관 환자 안전관리',
      description: '병원 내 환자 및 의료진의 안전한 출입 통제 및 모니터링 시스템',
      image: 'https://page.gensparksite.com/v1/base64_upload/5e08ccd7b84c99c0828b2865906380d1',
      category: '의료',
      technologies: ['HIPAA 준수', 'Emergency Alert', 'Biometric Security', 'Integration'],
      stats: { users: '3,000+', accuracy: '99.9%', period: '2023.09-현재' },
      link: '#'
    }
  ]

  const categories = ['전체', '교육', '정부', '기업', '의료']
  const [selectedCategory, setSelectedCategory] = useState('전체')

  const filteredPortfolio = selectedCategory === '전체' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory)

  return (
    <section id="portfolio" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              성공 
              <span className="text-blue-600 ml-2">사례</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              다양한 분야의 고객사들이 가온의 AI 얼굴인식 기술로 
              어떤 성과를 달성했는지 확인해보세요.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 fade-in-up">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 ${{
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }}`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {filteredPortfolio.map((item, index) => (
              <div 
                key={item.id} 
                className="group fade-in-up portfolio-card bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden h-64 bg-gradient-to-br from-blue-50 to-cyan-50">
                  <div className="w-full h-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
                    <div className="text-6xl text-blue-400">
                      {item.category === '교육' ? '🎓' : 
                       item.category === '정부' ? '🏛️' : 
                       item.category === '기업' ? '🏢' : '🏥'}
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-slate-700">
                    {item.category}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-slate-50 rounded-lg">
                    <div className="text-center">
                      <div className="text-sm text-slate-600 mb-1">사용자</div>
                      <div className="font-bold text-slate-800">{item.stats.users}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-slate-600 mb-1">정확도</div>
                      <div className="font-bold text-blue-600">{item.stats.accuracy}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-sm text-slate-600 mb-1">기간</div>
                      <div className="font-bold text-slate-800">{item.stats.period}</div>
                    </div>
                  </div>

                  {/* View More Button */}
                  <button className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2 group-hover:bg-blue-50 group-hover:text-blue-700">
                    <span>자세히 보기</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Achievement Stats */}
          <div className="fade-in-up">
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-12 text-white text-center">
              <h3 className="text-3xl font-bold mb-8">누적 성과</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { icon: <Users className="w-8 h-8" />, value: '20,000+', label: '총 사용자' },
                  { icon: <Award className="w-8 h-8" />, value: '50+', label: '완료 프로젝트' },
                  { icon: <Calendar className="w-8 h-8" />, value: '5년', label: '운영 경험' },
                  { icon: <ExternalLink className="w-8 h-8" />, value: '99.5%', label: '고객 만족도' },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-blue-400 mb-4 flex justify-center">{stat.icon}</div>
                    <div className="text-3xl font-bold mb-2">{stat.value}</div>
                    <div className="text-slate-300 text-sm">{stat.label}</div>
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
