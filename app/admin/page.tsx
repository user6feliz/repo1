import { prisma } from '@/lib/prisma'
import { Package, ShoppingBag, Users, DollarSign } from 'lucide-react'

async function getStats() {
  const [products, orders, users, totalRevenue] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.user.count(),
    prisma.order.aggregate({
      _sum: { total: true },
    }),
  ])

  return {
    products,
    orders,
    users,
    revenue: totalRevenue._sum.total || 0,
  }
}

export default async function AdminDashboard() {
  const stats = await getStats()

  const statCards = [
    {
      title: 'Produkty',
      value: stats.products,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      title: 'Zamówienia',
      value: stats.orders,
      icon: ShoppingBag,
      color: 'bg-green-500',
    },
    {
      title: 'Użytkownicy',
      value: stats.users,
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      title: 'Przychód',
      value: `${stats.revenue.toFixed(2)} zł`,
      icon: DollarSign,
      color: 'bg-yellow-500',
    },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div
            key={stat.title}
            className="bg-white rounded-lg shadow-md p-6 flex items-center space-x-4"
          >
            <div className={`${stat.color} p-3 rounded-lg`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


