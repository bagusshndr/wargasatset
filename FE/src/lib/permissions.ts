import {
  BadgeCent,
  Bell,
  Building2,
  ClipboardList,
  FileText,
  Home,
  LayoutDashboard,
  MapPinned,
  Megaphone,
  ReceiptText,
  Settings,
  ShieldCheck,
  Users,
  WalletCards
} from 'lucide-react';
import type { Access } from '../types';

export interface MenuItem {
  label: string;
  path: string;
  icon: typeof LayoutDashboard;
  roles: string[];
}

export const menuItems: MenuItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN'] },
  { label: 'Tenant', path: '/tenants', icon: Building2, roles: ['SUPER_ADMIN'] },
  { label: 'Lisensi', path: '/licenses', icon: ShieldCheck, roles: ['SUPER_ADMIN'] },
  { label: 'Wilayah', path: '/regions', icon: MapPinned, roles: ['SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN'] },
  { label: 'Pengurus', path: '/organization/members', icon: Users, roles: ['VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN'] },
  { label: 'Data Warga', path: '/citizens', icon: ClipboardList, roles: ['VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN'] },
  { label: 'Profil Saya', path: '/profile', icon: Users, roles: ['CITIZEN'] },
  { label: 'Keluarga', path: '/households', icon: Home, roles: ['RT_ADMIN', 'CITIZEN'] },
  { label: 'Data Rumah', path: '/houses', icon: Building2, roles: ['RT_ADMIN'] },
  { label: 'Iuran', path: '/dues/bills', icon: ReceiptText, roles: ['RT_ADMIN', 'CITIZEN'] },
  { label: 'Kas RT', path: '/cash-flow/report', icon: WalletCards, roles: ['VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN'] },
  { label: 'Laporan Warga', path: '/reports', icon: Bell, roles: ['VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN'] },
  { label: 'Pengumuman', path: '/announcements', icon: Megaphone, roles: ['VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN'] },
  { label: 'Surat Pengantar', path: '/letters/requests', icon: FileText, roles: ['VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN'] },
  { label: 'User Management', path: '/users', icon: BadgeCent, roles: ['SUPER_ADMIN', 'VILLAGE_ADMIN', 'RW_ADMIN'] },
  { label: 'Settings', path: '/settings', icon: Settings, roles: ['SUPER_ADMIN', 'VILLAGE_ADMIN'] }
];

export function canAccess(item: MenuItem, access: Access | null) {
  return Boolean(access && item.roles.includes(access.roleCode));
}
