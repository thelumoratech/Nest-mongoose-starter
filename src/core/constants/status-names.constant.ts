export const STATUS_NAMES = {
  // Generic Statuses
  SUCCESS: 'SUCCESS',
  FAILED: 'FAILED',
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',

  // Entity Statuses
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  DELETED: 'DELETED',
  ARCHIVED: 'ARCHIVED',
} as const;

export type StatusName = (typeof STATUS_NAMES)[keyof typeof STATUS_NAMES];
