import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { z } from 'zod'

// Validation schema for contact form
const contactSchema = z.object({
  name: z.string().min(1, '이름을 입력해주세요'),
  email: z.string().email('올바른 이메일 주소를 입력해주세요'),
  company: z.string().optional(),
  message: z.string().min(10, '메시지는 최소 10자 이상 입력해주세요')
})

// Email transporter configuration
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input data
    const validatedData = contactSchema.parse(body)

    // Email content
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: 'contact@newgaon.co.kr',
      subject: `[가온 홈페이지] 새로운 문의: ${validatedData.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #3b82f6; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
            새로운 문의가 도착했습니다
          </h2>

          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1e293b;">문의자 정보</h3>
            <p><strong>이름:</strong> ${validatedData.name}</p>
            <p><strong>이메일:</strong> ${validatedData.email}</p>
            ${validatedData.company ? `<p><strong>회사:</strong> ${validatedData.company}</p>` : ''}
          </div>

          <div style="margin: 20px 0;">
            <h3 style="color: #1e293b;">문의 내용</h3>
            <div style="background: white; border: 1px solid #e2e8f0; padding: 15px; border-radius: 4px;">
              ${validatedData.message.replace(/\n/g, '<br>')}
            </div>
          </div>

          <div style="border-top: 1px solid #e2e8f0; padding-top: 15px; margin-top: 30px; font-size: 12px; color: #64748b;">
            <p>이 메일은 가온(Newgaon) 홈페이지 문의 폼을 통해 자동 발송되었습니다.</p>
            <p>문의 시간: ${new Date().toLocaleString('ko-KR')}</p>
          </div>
        </div>
      `
    }

    // Send email
    await transporter.sendMail(mailOptions)

    // Here you could also save to database
    // await prisma.contact.create({ data: validatedData })

    return NextResponse.json({ 
      success: true, 
      message: '문의가 성공적으로 전송되었습니다. 빠른 시일 내에 연락드리겠습니다.' 
    })

  } catch (error) {
    console.error('Contact API Error:', error)

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors[0].message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: '문의 전송 중 오류가 발생했습니다. 다시 시도해주세요.' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  // Admin endpoint to get contact list
  try {
    // This would typically require authentication
    const contacts = [
      {
        id: '1',
        name: '홍길동',
        email: 'hong@example.com',
        company: '테스트 회사',
        message: '얼굴인식 솔루션 도입 문의드립니다.',
        createdAt: new Date()
      }
    ]

    return NextResponse.json({ success: true, data: contacts })
  } catch (error) {
    return NextResponse.json(
      { success: false, error: '데이터를 불러오는 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
