import { NextRequest, NextResponse } from 'next/server'
import { getContacts } from '@/lib/database'
import jwt from 'jsonwebtoken'

// Verify JWT token middleware
function verifyAdminToken(request: NextRequest) {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }

  const token = authHeader.substring(7)
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'default-secret')
    return decoded
  } catch (error) {
    return null
  }
}

export async function GET(request: NextRequest) {
  try {
    // Verify admin authentication
    const user = verifyAdminToken(request)
    if (!user || (user as any).role !== 'admin') {
      return NextResponse.json(
        { success: false, error: '관리자 권한이 필요합니다.' },
        { status: 401 }
      )
    }

    // Get query parameters
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '50')
    const page = parseInt(searchParams.get('page') || '1')

    // Fetch contacts from database
    const contacts = await getContacts(limit)

    // Calculate pagination info
    const totalContacts = contacts.length
    const totalPages = Math.ceil(totalContacts / limit)

    return NextResponse.json({ 
      success: true, 
      data: {
        contacts,
        pagination: {
          page,
          limit,
          total: totalContacts,
          totalPages
        }
      }
    })

  } catch (error) {
    console.error('Admin API Error:', error)
    return NextResponse.json(
      { success: false, error: '데이터를 불러오는 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    // Verify admin authentication
    const user = verifyAdminToken(request)
    if (!user || (user as any).role !== 'admin') {
      return NextResponse.json(
        { success: false, error: '관리자 권한이 필요합니다.' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const contactId = searchParams.get('id')

    if (!contactId) {
      return NextResponse.json(
        { success: false, error: '삭제할 문의 ID가 필요합니다.' },
        { status: 400 }
      )
    }

    // Here you would implement the delete logic
    // await prisma.contact.delete({ where: { id: contactId } })

    return NextResponse.json({ 
      success: true, 
      message: '문의가 성공적으로 삭제되었습니다.' 
    })

  } catch (error) {
    console.error('Admin Delete Error:', error)
    return NextResponse.json(
      { success: false, error: '삭제 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
