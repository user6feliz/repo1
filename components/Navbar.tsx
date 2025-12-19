'use client'

import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { ShoppingCart, User, LogOut, Menu, X, Package } from 'lucide-react'
import { useState } from 'react'

export function Navbar() {
  const { data: session } = useSession()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-primary-600">Merch</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-gray-700 hover:text-primary-600 transition"
            >
              Strona główna
            </Link>
            {session?.user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className="text-gray-700 hover:text-primary-600 transition"
              >
                Panel Admina
              </Link>
            )}
            {session ? (
              <>
                <Link
                  href="/cart"
                  className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Koszyk</span>
                </Link>
                <Link
                  href="/orders"
                  className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition"
                >
                  <Package className="w-5 h-5" />
                  <span>Zamówienia</span>
                </Link>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-700">{session.user?.name || session.user?.email}</span>
                  <button
                    onClick={() => signOut()}
                    className="flex items-center space-x-1 text-gray-700 hover:text-red-600 transition"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Wyloguj</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/auth/login"
                  className="text-gray-700 hover:text-primary-600 transition"
                >
                  Zaloguj
                </Link>
                <Link
                  href="/auth/register"
                  className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
                >
                  Zarejestruj
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              href="/"
              className="block text-gray-700 hover:text-primary-600 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Strona główna
            </Link>
            {session?.user?.role === 'ADMIN' && (
              <Link
                href="/admin"
                className="block text-gray-700 hover:text-primary-600 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Panel Admina
              </Link>
            )}
            {session ? (
              <>
                <Link
                  href="/cart"
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Koszyk</span>
                </Link>
                <Link
                  href="/orders"
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Package className="w-5 h-5" />
                  <span>Zamówienia</span>
                </Link>
                <div className="pt-4 border-t">
                  <p className="text-gray-700 mb-2">{session.user?.name || session.user?.email}</p>
                  <button
                    onClick={() => {
                      signOut()
                      setMobileMenuOpen(false)
                    }}
                    className="flex items-center space-x-2 text-gray-700 hover:text-red-600 transition"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Wyloguj</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="space-y-2">
                <Link
                  href="/auth/login"
                  className="block text-gray-700 hover:text-primary-600 transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Zaloguj
                </Link>
                <Link
                  href="/auth/register"
                  className="block bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Zarejestruj
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

