export const roleLabels: Record<string, string> = {
  SUPER_ADMIN: 'Super Admin',
  VILLAGE_ADMIN: 'Admin Kelurahan',
  RW_ADMIN: 'Admin RW',
  RT_ADMIN: 'Admin RT',
  CITIZEN: 'Warga'
};

export const statusTone: Record<string, 'green' | 'yellow' | 'red' | 'gray' | 'blue'> = {
  ACTIVE: 'green',
  PAID: 'green',
  APPROVED: 'green',
  RESOLVED: 'green',
  PENDING_VERIFICATION: 'yellow',
  SUBMITTED: 'yellow',
  UNDER_REVIEW: 'blue',
  REVISION_REQUIRED: 'yellow',
  IN_PROGRESS: 'blue',
  REVIEWED: 'blue',
  SIGNED: 'blue',
  COMPLETED: 'green',
  REVOKED: 'red',
  UNPAID: 'red',
  OVERDUE: 'red',
  REJECTED: 'red',
  INACTIVE: 'gray',
  SUSPENDED: 'gray'
};
