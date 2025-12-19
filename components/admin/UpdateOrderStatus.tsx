'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
interface UpdateOrderStatusProps {
  orderId: string
  currentStatus: string
}

const statusOptions: { value: string; label: string }[] = [
  { value: 'PENDING', label: 'Oczekujące' },
  { value: 'PROCESSING', label: 'W trakcie' },
  { value: 'SHIPPED', label: 'Wysłane' },
  { value: 'DELIVERED', label: 'Dostarczone' },
  { value: 'CANCELLED', label: 'Anulowane' },
]

export function UpdateOrderStatus({
  orderId,
  currentStatus,
}: UpdateOrderStatusProps) {
  const router = useRouter()
  const [status, setStatus] = useState(currentStatus)
  const [loading, setLoading] = useState(false)

  const handleUpdate = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        router.refresh()
      } else {
        alert('Nie udało się zaktualizować statusu')
      }
    } catch (error) {
      alert('Wystąpił błąd')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
      >
        {statusOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <button
        onClick={handleUpdate}
        disabled={loading || status === currentStatus}
        className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Zapisywanie...' : 'Zaktualizuj'}
      </button>
    </div>
  )
}

