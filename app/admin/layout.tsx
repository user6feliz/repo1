'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Package, ShoppingBag, Users, LayoutDashboard } from 'lucide-react'
import { Navbar } from '@/components/Navbar'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session } = useSession()
  const router = useRouter()

  if (session?.user?.role !== 'ADMIN') {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-red-600 text-lg">
              Brak uprawnień do dostępu do panelu admina
            </p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <nav className="bg-white rounded-lg shadow-md p-4 space-y-2">
              <Link
                href="/admin"
                className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-100 transition"
              >
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
              <Link
                href="/admin/products"
                className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-100 transition"
              >
                <Package className="w-5 h-5" />
                <span>Produkty</span>
              </Link>
              <Link
                href="/admin/orders"
                className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-100 transition"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>Zamówienia</span>
              </Link>
              <Link
                href="/admin/users"
                className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-100 transition"
              >
                <Users className="w-5 h-5" />
                <span>Użytkownicy</span>
              </Link>
            </nav>
          </aside>
          <main className="lg:col-span-3">{children}</main>
        </div>
      </div>
    </div>
  )
}


