import { NextRequest, NextResponse } from 'next/server'
import { query } from '@/lib/db'

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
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
      `UPDATE products
       SET name = $1, description = $2, price = $3, discount_price = $4,
           category_id = $5, image_url = $6, stock = $7, rating = $8,
           specs = $9, updated_at = NOW()
       WHERE id = $10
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
        resolvedParams.id,
      ]
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    return NextResponse.json({ product: result.rows[0] })
  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const resolvedParams = await params
    await query('DELETE FROM products WHERE id = $1', [resolvedParams.id])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 })
  }
}