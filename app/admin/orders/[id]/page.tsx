import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { UpdateOrderStatus } from '@/components/admin/UpdateOrderStatus'

async function getOrder(id: string) {
  return await prisma.order.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      items: {
        include: {
          product: {
            select: {
              name: true,
              price: true,
            },
          },
        },
      },
    },
  })
}

const statusLabels = {
  PENDING: 'Oczekujące',
  PROCESSING: 'W trakcie',
  SHIPPED: 'Wysłane',
  DELIVERED: 'Dostarczone',
  CANCELLED: 'Anulowane',
}

export default async function OrderDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const order = await getOrder(params.id)

  if (!order) {
    notFound()
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Szczegóły zamówienia</h1>
        <UpdateOrderStatus orderId={order.id} currentStatus={order.status} />
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Informacje o zamówieniu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">ID zamówienia</p>
              <p className="font-medium">{order.id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="font-medium">{statusLabels[order.status]}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Data utworzenia</p>
              <p className="font-medium">
                {new Date(order.createdAt).toLocaleString('pl-PL')}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Wartość</p>
              <p className="font-medium text-primary-600">
                {order.total.toFixed(2)} zł
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Użytkownik</h2>
          <div className="space-y-2">
            <p>
              <span className="text-gray-500">Imię i nazwisko: </span>
              <span className="font-medium">{order.user.name || 'Brak'}</span>
            </p>
            <p>
              <span className="text-gray-500">Email: </span>
              <span className="font-medium">{order.user.email}</span>
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Produkty</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                    Produkt
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                    Ilość
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                    Cena
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">
                    Razem
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {order.items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-2">{item.product.name}</td>
                    <td className="px-4 py-2">{item.quantity}</td>
                    <td className="px-4 py-2">{item.price.toFixed(2)} zł</td>
                    <td className="px-4 py-2 font-medium">
                      {(item.price * item.quantity).toFixed(2)} zł
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}


