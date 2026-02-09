import NextAuth, { DefaultSession, User } from "next-auth";
import type { NextAuthOptions, DefaultUser } from "next-auth";
import { getServerSession } from "next-auth/next";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { User as PrismaUser } from "@prisma/client";

// Types personnalisés pour l'authentification
export type UserRole = 'ADMIN' | 'MANAGER' | 'STAFF';
export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED';

type AuthUser = Omit<PrismaUser, 'password' | 'createdAt' | 'updatedAt'> & {
  role: UserRole;
  status: UserStatus;
};

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: UserRole;
      status: UserStatus;
    } & DefaultSession["user"];
  }
  
  interface User extends DefaultUser {
    role: UserRole;
    status: UserStatus;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: UserRole;
    status: UserStatus;
  }
}

export const authOptions: NextAuthOptions = {
  
  // Configuration des sessions
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 jours
    updateAge: 24 * 60 * 60, // Mise à jour de la session chaque jour
  },
  
  // Configuration des jetons JWT
  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
    maxAge: 30 * 24 * 60 * 60, // 30 jours
  },
  
  // Configuration des fournisseurs d'authentification
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Mot de passe", type: "password" },
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Veuillez fournir un email et un mot de passe");
        }

        // Récupérer l'utilisateur avec tous les champs nécessaires
        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
          select: {
            id: true,
            name: true,
            email: true,
            emailVerified: true,
            password: true,
            role: true,
            status: true,
            createdAt: true,
            updatedAt: true,
            image: true
          }
        });
        
        console.log('Utilisateur trouvé dans la base de données:', JSON.stringify(user, null, 2));

        if (!user) {
          throw new Error("Identifiants invalides");
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) {
          throw new Error("Mot de passe incorrect");
        }

        // Vérifier si le compte est actif
        if (user.status !== 'ACTIVE') {
          console.error('Compte non actif pour l\'utilisateur:', user.email, 'Statut:', user.status);
          throw new Error("Ce compte n'est pas actif. Veuillez contacter l'administrateur.");
        }

        console.log('Utilisateur connecté avec succès:', {
          id: user.id,
          email: user.email,
          role: user.role,
          status: user.status
        });

        // Retourner les informations de l'utilisateur sans le mot de passe
        const userWithoutPassword = {
          id: user.id,
          name: user.name || user.email.split('@')[0],
          email: user.email,
          emailVerified: user.emailVerified || null,
          image: null,
          role: user.role as UserRole,
          status: user.status as UserStatus
        } as User;

        return userWithoutPassword;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      console.log('JWT Callback - User:', JSON.stringify(user, null, 2));
      console.log('JWT Callback - Token avant mise à jour:', JSON.stringify(token, null, 2));
      
      // Ajouter les informations utilisateur au token lors de la connexion
      if (user) {
        token.id = user.id;
        token.role = user.role || 'STAFF'; // Valeur par défaut si le rôle est manquant
        token.status = user.status || 'ACTIVE';
        
        console.log('JWT Callback - Token après mise à jour:', JSON.stringify(token, null, 2));
      }
      
      return token;
    },
    async session({ session, token }) {
      console.log('Session Callback - Token reçu:', JSON.stringify(token, null, 2));
      console.log('Session Callback - Session avant mise à jour:', JSON.stringify(session, null, 2));
      
      // Ajouter les informations du token à la session
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = (token.role || 'STAFF') as UserRole; // Valeur par défaut
        session.user.status = (token.status || 'ACTIVE') as UserStatus;
        
        console.log('Session Callback - Session après mise à jour:', JSON.stringify(session, null, 2));
      }
      
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Rediriger vers /admin après connexion
      if (url === baseUrl + '/admin') {
        return url;
      }
      // Pour toutes les autres redirections, utiliser l'URL de base
      return baseUrl + '/admin';
    }
  },
  
  // Configuration des pages personnalisées
  pages: {
    signIn: "/login",
    signOut: "/login",
    error: "/login?error=Une erreur est survenue",
  },
  
  // Configuration des cookies
  cookies: {
    sessionToken: {
      name: `__Secure-next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: 'lax', // ou 'strict' pour plus de sécurité
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        domain: process.env.NODE_ENV === 'production' ? '.votredomaine.com' : undefined,
      },
    },
  },
  
  // Activer le mode debug en développement
  debug: process.env.NODE_ENV === "development",
  
  // Configuration des événements
  events: {
    async signIn(message) {
      console.log('Utilisateur connecté :', message.user?.email);
    },
    async signOut(message) {
      console.log('Utilisateur déconnecté :', message.token?.email);
    },
  },
  
  // Configuration du thème
  theme: {
    colorScheme: 'light',
    brandColor: '#10B981', // Couleur verte de ForEstia
    logo: '/logo.png',
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
export const getAuthSession = () => getServerSession(authOptions);
