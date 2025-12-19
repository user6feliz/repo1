/**
 * Skrypt do tworzenia konta administratora
 * Uruchom: npx tsx scripts/create-admin.ts
 */

import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import readline from 'readline'

const prisma = new PrismaClient()

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

function question(query: string): Promise<string> {
  return new Promise((resolve) => rl.question(query, resolve))
}

async function main() {
  console.log('Tworzenie konta administratora...\n')

  const email = await question('Email: ')
  const name = await question('Imię i nazwisko: ')
  const password = await question('Hasło: ')

  const existingUser = await prisma.user.findUnique({
    where: { email },
  })

  if (existingUser) {
    console.log('\nUżytkownik o tym emailu już istnieje!')
    rl.close()
    await prisma.$disconnect()
    return
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
      role: 'ADMIN',
    },
  })

  console.log(`\n✓ Konto administratora utworzone pomyślnie!`)
  console.log(`  Email: ${user.email}`)
  console.log(`  ID: ${user.id}`)

  rl.close()
  await prisma.$disconnect()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})


