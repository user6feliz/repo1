import { Navbar } from '@/components/Navbar'
import { ProductCard } from '@/components/ProductCard'
import { prisma } from '@/lib/prisma'

async function getProducts() {
  return await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  })
}

export default async function Home() {
  const products = await getProducts()

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Witaj w naszym sklepie!
          </h1>
          <p className="text-xl text-gray-600">
            Odkryj naszą kolekcję wyjątkowego merchu
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Brak produktów w sklepie. Sprawdź później!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

