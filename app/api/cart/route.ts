import { query } from '@/lib/db'
import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

// Helper to get or create session ID
async function getSessionId() {
  const cookieStore = await cookies()
  let sessionId = cookieStore.get('session_id')?.value
  
  if (!sessionId) {
    sessionId = crypto.randomUUID()
    cookieStore.set('session_id', sessionId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30 // 30 days
    })
  }
  
  return sessionId
}

export async function GET(request: NextRequest) {
  try {
    const sessionId = await getSessionId()

    const result = await query(`
      SELECT 
        ci.*,
        json_build_object(
          'id', p.id,
          'name', p.name,
          'price', p.price,
          'discount_price', p.discount_price,
          'image_url', p.image_url,
          'stock', p.stock
        ) as product
      FROM cart_items ci
      LEFT JOIN products p ON ci.product_id = p.id
      WHERE ci.session_id = $1
    `, [sessionId])

    return NextResponse.json({ items: result.rows })
  } catch (error) {
    console.error('Error fetching cart:', error)
    return NextResponse.json(
      { error: 'Failed to fetch cart' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const sessionId = await getSessionId()
    const { product_id, quantity } = await request.json()

    // Check if item already in cart
    const existingItem = await query(
      'SELECT id, quantity FROM cart_items WHERE session_id = $1 AND product_id = $2',
      [sessionId, product_id]
    )

    let result
    if (existingItem.rows.length > 0) {
      // Update quantity
      const updateResult = await query(
        'UPDATE cart_items SET quantity = $1 WHERE id = $2 RETURNING *',
        [existingItem.rows[0].quantity + quantity, existingItem.rows[0].id]
      )
      result = updateResult.rows[0]
    } else {
      // Insert new item
      const insertResult = await query(
        'INSERT INTO cart_items (session_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING *',
        [sessionId, product_id, quantity]
      )
      result = insertResult.rows[0]
    }

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error adding to cart:', error)
    return NextResponse.json(
      { error: 'Failed to add to cart' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const sessionId = await getSessionId()
    const { searchParams } = new URL(request.url)
    const cartItemId = searchParams.get('id')

    if (!cartItemId) {
      return NextResponse.json(
        { error: 'Cart item ID required' },
        { status: 400 }
      )
    }

    await query(
      'DELETE FROM cart_items WHERE id = $1 AND session_id = $2',
      [cartItemId, sessionId]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error removing from cart:', error)
    return NextResponse.json(
      { error: 'Failed to remove from cart' },
      { status: 500 }
    )
  }
}
