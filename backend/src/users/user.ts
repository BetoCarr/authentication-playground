export type UserRole = 'USER' | 'ADMIN'

export interface PublicUser {
  id: string
  email: string
  role: UserRole
  createdAt: string
  updatedAt: string
}
