import { Navbar } from '@/components/Navbar'
import { prisma } from '@/lib/prisma'
import { notFound } from 'next/navigation'
import { AddToCartButton } from '@/components/AddToCartButton'
import Image from 'next/image'

async function getProduct(id: string) {
  return await prisma.product.findUnique({
    where: { id },
  })
}

export default async function ProductPage({
  params,
}: {
  params: { id: string }
}) {
  const product = await getProduct(params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            <div className="relative h-96 bg-gray-200 rounded-lg">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover rounded-lg"
                  unoptimized
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  Brak zdjęcia
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  {product.name}
                </h1>
                <p className="text-2xl font-semibold text-primary-600 mb-6">
                  {product.price.toFixed(2)} zł
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {product.description}
                </p>
                <div className="mb-6">
                  <span
                    className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                      product.stock > 0
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {product.stock > 0
                      ? `Dostępny (${product.stock} szt.)`
                      : 'Brak w magazynie'}
                  </span>
                </div>
              </div>

              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

