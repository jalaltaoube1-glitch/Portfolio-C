
import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()
const JWT_SECRET = 'infs2012-secret-key'

app.use(cors())
app.use(express.json())

// Middleware: verifies the JWT from the Authorization header.
function authenticate(req, res, next) {
  const auth = req.headers.authorization

  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  try {
    req.user = jwt.verify(auth.slice(7), JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

// ── Task 1: Login ─────────────────────────────────────────────────────────────

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body

  try {
    const user = await prisma.user.findUnique({
      where: { email }
    })

    if (!user) {
      return res.status(401).json({
        error: 'Invalid email or password'
      })
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.passwordHash
    )

    if (!passwordMatch) {
      return res.status(401).json({
        error: 'Invalid email or password'
      })
    }

    const token = jwt.sign(
      { id: user.id },
      JWT_SECRET
    )

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    })

  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ error: 'Server error' })
  }
})

// ── Task 2: Register ──────────────────────────────────────────────────────────

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body

  try {
    const passwordHash = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash
      }
    })

    const token = jwt.sign(
      { id: user.id },
      JWT_SECRET
    )

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    })

  } catch (error) {
    console.error('Registration error:', error)
    res.status(400).json({
      error: 'Registration failed. Email may already be registered.'
    })
  }
})

// ── Task 3: Create Review ─────────────────────────────────────────────────────

app.post('/api/reviews', authenticate, async (req, res) => {
  const { productTitle, reviewText, rating } = req.body

  try {
    const review = await prisma.review.create({
      data: {
        productTitle,
        reviewText,
        rating: parseInt(rating),
        userId: req.user.id
      }
    })

    res.json(review)

  } catch (error) {
    console.error('Create review error:', error)
    res.status(500).json({
      error: 'Failed to create review'
    })
  }
})

// ── Get All Reviews ──────────────────────────────────────────────────────────

app.get('/api/reviews', async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      orderBy: { createdAt: 'desc' }
    })

    res.json(reviews)

  } catch (error) {
    console.error('Fetch reviews error:', error)
    res.status(500).json({
      error: 'Failed to fetch reviews'
    })
  }
})

// ── Task 5: IDOR Exploration ──────────────────────────────────────────────────
// IDOR Vulnerability:
// 1. What is the vulnerability?
// An authenticated user can access another user's review by guessing its ID.
//
// 2. Who could be affected, and how?
// Any user could have their private review accessed by another logged-in user.
//
// 3. What one check would fix it?
// if (review.userId !== req.user.id) {
//   return res.status(403).json({ error: 'Forbidden' })
// }
app.get('/api/reviews/:id', authenticate, async (req, res) => {
  const review = await prisma.review.findUnique({
    where: { id: parseInt(req.params.id) }
  })

  if (!review) {
    return res.status(404).json({ error: 'Not found' })
  }

  res.json(review)
})

// ── Start Server ─────────────────────────────────────────────────────────────

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001')
})
