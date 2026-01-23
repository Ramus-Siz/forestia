import { NextResponse } from 'next/server';

// Utilisation de require pour éviter les problèmes de typage pendant la génération
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient({
  log: ['query', 'error', 'warn']
});

// GET /api/members - Récupérer tous les membres
export async function GET() {
  try {
    const members = await prisma.member.findMany({
      orderBy: {
        fullName: 'asc',
      },
    });
    return NextResponse.json(members);
  } catch (error) {
    console.error('Erreur lors de la récupération des membres:', error);
    return NextResponse.json(
      { message: 'Erreur lors de la récupération des membres' },
      { status: 500 }
    );
  }
}

// POST /api/members - Créer un nouveau membre
export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Validation des données requises
    if (!data.fullName || !data.email || !data.matricule) {
      return NextResponse.json(
        { message: 'Les champs nom, email et matricule sont obligatoires' },
        { status: 400 }
      );
    }

    // Vérifier si le matricule existe déjà
    const existingMatricule = await prisma.member.findUnique({
      where: { matricule: data.matricule },
    });

    if (existingMatricule) {
      return NextResponse.json(
        { message: 'Ce matricule est déjà utilisé' },
        { status: 400 }
      );
    }

    // Vérifier si l'email existe déjà
    const existingEmail = await prisma.member.findUnique({
      where: { email: data.email },
    });

    if (existingEmail) {
      return NextResponse.json(
        { message: 'Cet email est déjà utilisé' },
        { status: 400 }
      );
    }

    // Créer le membre
    const member = await prisma.member.create({
      data: {
        fullName: data.fullName,
        email: data.email,
        matricule: data.matricule,
        phone: data.phone || null,
        role: data.role || 'inventaire',
        zone: data.zone || null,
        status: data.status || 'actif',
        photoUrl: data.photoUrl || null,
        signatureUrl: data.signatureUrl || null,
        certificates: data.certificates ? JSON.stringify(data.certificates) : null,
      },
    });

    return NextResponse.json(member, { status: 201 });
  } catch (error) {
    console.error('Erreur lors de la création du membre:', error);
    return NextResponse.json(
      { message: 'Erreur lors de la création du membre' },
      { status: 500 }
    );
  }
}
