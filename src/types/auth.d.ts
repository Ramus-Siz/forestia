import { DefaultSession } from "next-auth";

declare module "next-auth" {
  // Définir les rôles possibles
  type UserRole = 'ADMIN' | 'MANAGER' | 'STAFF';
  type UserStatus = 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED';

  interface Session {
    user: {
      id: string;
      role: UserRole;
      status: UserStatus;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: UserRole;
    status: UserStatus;
    email: string;
    name?: string | null;
    image?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: 'ADMIN' | 'MANAGER' | 'STAFF';
    status: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'SUSPENDED';
  }
}
