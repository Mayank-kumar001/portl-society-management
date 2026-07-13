export type Role = "RESIDENT" | "SECURITY_GUARD" | "SOCIETY_ADMIN";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  image?: string | null;
}
