import { query } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const limit = parseInt(searchParams.get('limit') || '20')
    const page = parseInt(searchParams.get('page') || '1')
    const offset = (page - 1) * limit

    let whereClause = ''
    const params: any[] = []
    let paramIndex = 1

    if (category) {
      whereClause += ` AND category_id = $${paramIndex}`
      params.push(category)
      paramIndex++
    }

    if (search) {
      whereClause += ` AND name ILIKE $${paramIndex}`
      params.push(`%${search}%`)
      paramIndex++
    }

    // Get total count
    const countQuery = `SELECT COUNT(*) as count FROM products WHERE 1=1 ${whereClause}`
    const countResult = await query(countQuery, params)
    const total = parseInt(countResult.rows[0].count)

    // Get products
    const productsQuery = `
      SELECT * FROM products 
      WHERE 1=1 ${whereClause}
      ORDER BY created_at DESC
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `
    params.push(limit, offset)
    const productsResult = await query(productsQuery, params)

    return NextResponse.json({
      products: productsResult.rows,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

