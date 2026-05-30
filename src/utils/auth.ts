import { User, UserRole } from '../types';
import { getUsers, saveSession, getSession } from './storage';

export function authenticateUser(username: string, password: string): { success: boolean; user?: User; error?: string } {
  const users = getUsers();
  const found = users.find(u => u.username.toLowerCase() === username.toLowerCase() && u.password === password);
  
  if (!found) {
    return {
      success: false,
      error: 'Geçersiz Kullanıcı Adı veya Şifre. Lütfen demo bilgilerini kontrol edin.'
    };
  }

  const authenticatedUser: User = {
    id: found.id,
    name: found.name,
    role: found.role as UserRole,
    username: found.username,
    sessionToken: `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  };

  saveSession(authenticatedUser);
  return {
    success: true,
    user: authenticatedUser
  };
}

export function getCurrentUser(): User | null {
  return getSession();
}

export function logoutUser() {
  saveSession(null);
}

export function checkRoleAccess(user: User | null, allowedRoles: UserRole[]): boolean {
  if (!user) return false;
  return allowedRoles.includes(user.role);
}
