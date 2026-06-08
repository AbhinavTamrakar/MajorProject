import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      description,
      price,
      discount_price,
      category_id,
      image_url,
      stock,
      rating,
      specs,
    } = body

    if (!name || !description || !price || !category_id) {
      return NextResponse.json(
        { error: 'Missing required fields: name, description, price, category_id' },
        { status: 400 }
      )
    }

    const result = await query(
      `INSERT INTO products
         (name, description, price, discount_price, category_id, image_url, stock, rating, specs, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())
       RETURNING *`,
      [
        name,
        description,
        price,
        discount_price || null,
        category_id,
        image_url || null,
        stock ?? 0,
        rating ?? 5,
        JSON.stringify(specs ?? {}),
      ]
    )

    return NextResponse.json({ product: result.rows[0] })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}