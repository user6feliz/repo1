import { prisma } from '@/lib/prisma'
import { ProductForm } from '@/components/admin/ProductForm'
import { notFound } from 'next/navigation'

async function getProduct(id: string) {
  return await prisma.product.findUnique({
    where: { id },
  })
}

export default async function EditProductPage({
  params,
}: {
  params: { id: string }
}) {
  const product = await getProduct(params.id)

  if (!product) {
    notFound()
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8 text-gray-900">Edytuj produkt</h1>
      <ProductForm product={product} />
    </div>
  )
}


