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
  // Configuration de la base de données (optionnel si vous utilisez des adaptateurs)
  database: process.env.DATABASE_URL,
  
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

        const user = await prisma.user.findUnique({
          where: { email: credentials.email },
        });

        if (!user) {
          throw new Error("Identifiants invalides");
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) {
          throw new Error("Mot de passe incorrect");
        }

        // Vérifier que l'utilisateur a un rôle autorisé (ADMIN ou MANAGER)
        const allowedRoles: ('ADMIN' | 'MANAGER')[] = ['ADMIN', 'MANAGER'];
        if (!allowedRoles.includes(user.role as 'ADMIN' | 'MANAGER')) {
          throw new Error("Accès non autorisé. Seuls les administrateurs et gestionnaires peuvent se connecter.");
        }

        // Vérifier le statut du compte
        const userStatus = user.status as 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED';
        if (userStatus !== 'ACTIVE') {
          if (userStatus === 'PENDING') {
            throw new Error("Votre compte est en attente de validation par un administrateur.");
          } else if (userStatus === 'SUSPENDED') {
            throw new Error("Votre compte a été suspendu. Veuillez contacter l'administrateur.");
          } else if (userStatus === 'INACTIVE') {
            throw new Error("Votre compte est inactif. Veuillez contacter l'administrateur.");
          } else {
            throw new Error("Statut du compte non reconnu. Veuillez contacter l'administrateur.");
          }
        }

        // Retourner les informations de l'utilisateur sans le mot de passe
        // avec les champs requis par NextAuth
        const userWithoutPassword = {
          id: user.id,
          name: user.name || null,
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
      // Ajouter les informations utilisateur au token lors de la connexion
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.status = user.status;
      }
      return token;
    },
    async session({ session, token }) {
      // Ajouter les informations du token à la session
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as UserRole;
        session.user.status = token.status as UserStatus;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Rediriger après connexion
      if (url.startsWith(baseUrl)) return url;
      return baseUrl + (url.startsWith('/') ? url : `/${url}`);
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
