import { PrismaClient } from '@prisma/client'

declare global {
  var prisma: PrismaClient | undefined
}

const prisma = globalThis.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = prisma
}

export default prisma

// Contact Form utilities
export async function createContact(data: {
  name: string
  email: string
  company?: string
  message: string
}) {
  try {
    const contact = await prisma.contact.create({
      data: {
        ...data,
        createdAt: new Date()
      }
    })
    return contact
  } catch (error) {
    console.error('Database error:', error)
    throw error
  }
}

export async function getContacts(limit = 50) {
  try {
    const contacts = await prisma.contact.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit
    })
    return contacts
  } catch (error) {
    console.error('Database error:', error)
    throw error
  }
}

// User management utilities
export async function createUser(data: {
  email: string
  name: string
  password: string
  role?: 'admin' | 'user'
}) {
  try {
    const user = await prisma.user.create({
      data: {
        ...data,
        role: data.role || 'user',
        createdAt: new Date()
      }
    })
    return user
  } catch (error) {
    console.error('Database error:', error)
    throw error
  }
}

export async function getUserByEmail(email: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { email }
    })
    return user
  } catch (error) {
    console.error('Database error:', error)
    throw error
  }
}
