import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    const users = [
        { email: 'admin@nitgoa.ac.in', name: 'Admin User', role: 'ADMIN' },
        { email: 'warden@nitgoa.ac.in', name: 'Chief Warden', role: 'WARDEN' },
        { email: 'caretaker@nitgoa.ac.in', name: 'Block A Caretaker', role: 'CARETAKER', block: 'A' },
        { email: 'gate@nitgoa.ac.in', name: 'Gate Security', role: 'GATE_SECURITY' },
        { email: 'student@nitgoa.ac.in', name: 'Test Student', role: 'STUDENT', rollNumber: '2024001', block: 'A', room: '101' },
    ]

    for (const user of users) {
        const upserted = await prisma.user.upsert({
            where: { email: user.email },
            update: {},
            create: user,
        })
        console.log(`Upserted user: ${upserted.email} as ${upserted.role}`)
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
