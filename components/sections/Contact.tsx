"use client"

import { useState, useRef } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react'
import { ContactFormData } from '@/types'

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (data.success) {
        setSubmitStatus('success')
        setSubmitMessage(data.message || '문의가 성공적으로 전송되었습니다.')
        setFormData({ name: '', email: '', company: '', message: '' })
      } else {
        setSubmitStatus('error')
        setSubmitMessage(data.error || '문의 전송 중 오류가 발생했습니다.')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
      setSubmitMessage('네트워크 오류가 발생했습니다. 다시 시도해주세요.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: '전화',
      value: '031-281-3980',
      description: '평일 09:00 - 18:00'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: '이메일',
      value: 'contact@newgaon.co.kr',
      description: '24시간 문의 가능'
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: '주소',
      value: '경기도 용인시 기흥구',
      description: '용구대로 2469번길 164 280호'
    }
  ]

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              함께 
              <span className="text-blue-600 ml-2">성장하세요</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              가온의 AI 얼굴인식 솔루션에 대해 궁금한 점이 있으시거나 도입을 검토 중이시라면 
              언제든지 문의해 주세요. 전문 컨설턴트가 맞춤형 솔루션을 제안해드리겠습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">무료 상담 신청</h3>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-6 flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5" />
                  <span>{submitMessage}</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6 flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5" />
                  <span>{submitMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                      이름 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                      placeholder="홍길동"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                      이메일 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                      placeholder="hong@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-semibold text-slate-700 mb-2">
                    회사/기관명
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                    placeholder="(주)가온테크놀로지"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                    문의 내용 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors resize-none"
                    placeholder="얼굴인식 출결관리 시스템 도입을 검토 중입니다. 자세한 상담을 받고 싶습니다."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-4 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>전송 중...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>무료 상담 신청</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 text-sm text-slate-500 text-center">
                <p>문의 주신 내용은 빠른 시일 내에 전문 상담사가 연락드리겠습니다.</p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">연락처 정보</h3>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4 p-6 bg-white rounded-xl border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="text-blue-600 mt-1">{info.icon}</div>
                    <div>
                      <h4 className="text-lg font-semibold text-slate-800 mb-1">{info.title}</h4>
                      <p className="text-slate-900 font-medium mb-1">{info.value}</p>
                      <p className="text-slate-600 text-sm">{info.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-8 text-center border border-blue-100">
                <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center mb-4">
                  <div className="text-6xl text-blue-400">🗺️</div>
                </div>
                <h4 className="text-lg font-semibold text-slate-800 mb-2">오시는 길</h4>
                <p className="text-slate-600">용인시 기흥구 소재, 교통이 편리한 위치에 있습니다</p>
              </div>

              {/* Quick Stats */}
              <div className="bg-slate-800 rounded-xl p-8 text-white">
                <h4 className="text-xl font-semibold mb-6 text-center">빠른 응답 서비스</h4>
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-400 mb-2">1시간</div>
                    <div className="text-sm text-slate-300">평균 응답시간</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-blue-400 mb-2">24시간</div>
                    <div className="text-sm text-slate-300">상담 가능시간</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
