'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Product } from '@prisma/client'
import { ShoppingCart } from 'lucide-react'

interface AddToCartButtonProps {
  product: Product
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { data: session } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleAddToCart = async () => {
    if (!session) {
      router.push('/auth/login')
      return
    }

    if (product.stock === 0) {
      alert('Produkt jest niedostępny')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, quantity: 1 }),
      })

      if (response.ok) {
        alert('Produkt dodany do koszyka!')
      } else {
        alert('Nie udało się dodać produktu do koszyka')
      }
    } catch (error) {
      alert('Wystąpił błąd')
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleAddToCart}
      disabled={loading || product.stock === 0}
      className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
    >
      <ShoppingCart className="w-5 h-5" />
      <span>
        {loading
          ? 'Dodawanie...'
          : product.stock === 0
          ? 'Niedostępny'
          : 'Dodaj do koszyka'}
      </span>
    </button>
  )
}


