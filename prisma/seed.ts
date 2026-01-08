import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const password = await hash('admin123', 12)
  const user = await prisma.user.upsert({
    where: { email: 'admin@company.com' },
    update: {},
    create: {
      email: 'admin@company.com',
      name: 'Super Admin',
      password,
    },
  })
  console.log({ user })

  // Seed Company Profile if empty
  const profileCount = await prisma.companyProfile.count()
  if (profileCount === 0) {
    await prisma.companyProfile.create({
      data: {
        name: 'Clasely Services',
        description: 'Kami adalah penyedia jasa profesional terpercaya.',
        vision: 'Menjadi pemimpin pasar dalam solusi digital.',
        mission: 'Memberikan layanan terbaik dengan integritas tinggi.',
        contactEmail: 'info@clasely.com',
        contactPhone: '+62 812 3456 7890',
        address: 'Jl. Sudirman No. 1, Jakarta Pusat',
        values: JSON.stringify(['Integritas', 'Profesionalisme', 'Inovasi']),
      },
    })
    console.log('Company Profile seeded')
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
