import {IUser} from '../interfaces/user.interface';

export interface IMockCredentials {
  email: string;
  password: string;
}

export interface IMockAccount {
  credentials: IMockCredentials;
  user: IUser;
}

export const MOCK_ACCOUNTS: IMockAccount[] = [
  {
    credentials: {
      email: 'admin@admin.com',
      password: 'Admin111',
    },
    user: {
      id: '1',
      email: 'admin@admin.com',
      firstName: 'Олексій',
      lastName: 'Коваленко',
      role: 'Admin',
      phone: '+380 (67) 123-45-67',
      avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=admin',
      createdAt: '2026-01-15T10:00:00Z',
    },
  },
  {
    credentials: {
      email: 'user@user.com',
      password: 'User111',
    },
    user: {
      id: '2',
      email: 'user@user.com',
      firstName: 'Марія',
      lastName: 'Петренко',
      role: 'User',
      phone: '+380 (50) 987-65-43',
      avatarUrl: 'https://api.dicebear.com/9.x/avataaars/svg?seed=user',
      createdAt: '2026-02-20T14:30:00Z',
    },
  },
];
