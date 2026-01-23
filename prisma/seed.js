import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  // Créer un admin par défaut si aucun utilisateur n'existe
  const userCount = await prisma.user.count();
  
  if (userCount === 0) {
    const hashedPassword = await hash('admin123', 12); // Hachage du mot de passe
    
    await prisma.user.create({
      data: {
        email: 'admin@example.com',
        name: 'Administrateur',
        password: hashedPassword,
        role: 'ADMIN',
        status: 'ACTIVE',
      },
    });
    console.log('✅ Admin utilisateur créé avec succès');
  }

  // Ajouter des données de test pour les membres
  const memberCount = await prisma.member.count();
  
  if (memberCount === 0) {
    const adminUser = await prisma.user.findFirst({
      where: { email: 'admin@example.com' },
    });

    if (!adminUser) {
      throw new Error('Admin user not found');
    }
    
    await prisma.member.createMany({
      data: [
        {
          fullName: 'Jean Dupont',
          email: 'jean.dupont@example.com',
          matricule: 'M001',
          phone: '+1234567890',
          role: 'inventaire',
          zone: 'Zone Nord',
          status: 'actif',
          createdById: adminUser.id,
        },
        {
          fullName: 'Marie Martin',
          email: 'marie.martin@example.com',
          matricule: 'M002',
          phone: '+1987654321',
          role: 'surveillance',
          zone: 'Zone Sud',
          status: 'formation',
          createdById: adminUser.id,
        },
      ],
    });
    console.log('✅ Membres de test créés avec succès');
  }
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
