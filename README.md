# Merch Platform - Platforma E-commerce

Kompletna platforma do sprzedaży merchu zbudowana w Next.js 14 z TypeScript, Tailwind CSS i Prisma.

## Funkcjonalności

### Strona główna
- Lista produktów z responsywnym układem
- Szczegóły produktu
- Koszyk zakupów

### Panel Admina
- **Zarządzanie produktami**: Dodawanie, edycja, usuwanie produktów
- **Zarządzanie zamówieniami**: Przeglądanie i aktualizacja statusów zamówień
- **Zarządzanie użytkownikami**: Przeglądanie listy użytkowników i ich statystyk

### Autoryzacja
- Rejestracja użytkowników
- Logowanie z NextAuth.js
- Ochrona tras admina
- Role użytkowników (USER/ADMIN)

### Responsywność
- Pełna responsywność dla mobile, tablet i desktop
- Mobile-first design
- Adaptacyjne menu nawigacyjne

## Technologie

- **Next.js 14** - Framework React z App Router
- **TypeScript** - Typowanie statyczne
- **Tailwind CSS** - Stylowanie
- **Prisma** - ORM do zarządzania bazą danych
- **NextAuth.js** - Autoryzacja i sesje
- **SQLite** - Baza danych (można zmienić na PostgreSQL/MySQL)

## Instalacja

1. Zainstaluj zależności:
```bash
npm install
```

2. Skonfiguruj zmienne środowiskowe:
```bash
cp .env.example .env
```

Edytuj plik `.env` i ustaw:
- `DATABASE_URL` - URL do bazy danych
- `NEXTAUTH_SECRET` - Sekretny klucz (wygeneruj losowy string)
- `NEXTAUTH_URL` - URL aplikacji (domyślnie http://localhost:3000)

3. Zainicjalizuj bazę danych:
```bash
npx prisma generate
npx prisma db push
```

4. Uruchom serwer deweloperski:
```bash
npm run dev
```

5. Otwórz [http://localhost:3000](http://localhost:3000) w przeglądarce.

## Tworzenie konta administratora

### Metoda 1: Użyj skryptu (zalecane)

```bash
npx tsx scripts/create-admin.ts
```

Skrypt poprosi Cię o podanie email, imienia i hasła.

### Metoda 2: Prisma Studio

```bash
npx prisma studio
```

1. Utwórz nowego użytkownika przez interfejs
2. Ustaw rolę na `ADMIN`
3. Hasło musi być zahashowane (użyj bcrypt)

### Metoda 3: Bezpośrednio w bazie danych

Możesz również zmienić rolę istniejącego użytkownika na `ADMIN` bezpośrednio w bazie danych.

## Struktura projektu

```
app/
  ├── admin/          # Panel administracyjny
  ├── api/            # API routes
  ├── auth/           # Strony logowania/rejestracji
  ├── cart/           # Koszyk
  ├── products/       # Strony produktów
  └── page.tsx        # Strona główna

components/
  ├── admin/          # Komponenty panelu admina
  └── ...             # Inne komponenty

lib/
  ├── auth.ts         # Konfiguracja NextAuth
  └── prisma.ts       # Klient Prisma

prisma/
  └── schema.prisma   # Schemat bazy danych
```

## Uwagi

- Platforma używa SQLite jako domyślnej bazy danych. W produkcji zaleca się użycie PostgreSQL lub MySQL.
- Koszyk zakupów jest uproszczony - w pełnej wersji powinien być przechowywany w bazie danych.
- Obrazy produktów używają URL - w produkcji zaleca się użycie uploadu plików (np. Cloudinary, AWS S3).

## Licencja

MIT

