/** Screens behind the user-app sign-in, mapped to the staging test brief. */
export type UserArea = {
  id: string;
  brief: string;
  path: string;
  heading: string;
};

export const userAreas: UserArea[] = [
  {
    id: 'nil-deals',
    brief: 'NIL deals',
    path: '/nil-deals',
    heading: 'Branding & NIL',
  },
  {
    id: 'video-monitoring',
    brief: 'AI monitoring',
    path: '/monitoring',
    heading: 'Monitoring',
  },
  {
    id: 'likeness-protection',
    brief: 'AI monitoring',
    path: '/athlete-protection',
    heading: 'Athlete protection',
  },
  {
    id: 'fraud-checks',
    brief: 'AI monitoring',
    path: '/fraud-checks',
    heading: 'AI fraud checks',
  },
  {
    id: 'rights-registry',
    brief: 'Rights registry',
    path: '/rights/registry',
    heading: 'Assets',
  },
  {
    id: 'marketplace',
    brief: 'Licences',
    path: '/rights/marketplace',
    heading: 'Rights marketplace',
  },
  {
    id: 'licence-requests',
    brief: 'Licences',
    path: '/rights/usage-requests',
    heading: 'Licence requests',
  },
  {
    id: 'licences',
    brief: 'Licences',
    path: '/rights/grants',
    heading: 'Grants & agreements',
  },
  {
    id: 'earnings',
    brief: 'Payouts, monetization and royalties',
    path: '/finance',
    heading: 'Payments & earnings',
  },
  {
    id: 'billing',
    brief: 'Billing',
    path: '/billing',
    heading: 'Billing & your plan',
  },
  {
    id: 'provenance',
    brief: 'Data provenance and the blockchain audit ledger',
    path: '/data-provenance',
    heading: 'Data provenance',
  },
  {
    id: 'activity-proofs',
    brief: 'Data provenance and the blockchain audit ledger',
    path: '/activity',
    heading: 'Activity & Proofs',
  },
  {
    id: 'audit-log',
    brief: 'Data provenance and the blockchain audit ledger',
    path: '/settings/audit',
    heading: 'Account Audit Trail',
  },
];

/** Admin console screens. They open only after the authenticator code. */
export const adminAreas: UserArea[] = [
  { id: 'sales', brief: 'Sales-assisted flow', path: '/sales', heading: 'Sales' },
  {
    id: 'custom-plans',
    brief: 'Custom plans',
    path: '/billing/custom-plans',
    heading: 'Custom plans',
  },
  { id: 'nil', brief: 'NIL deals', path: '/nil', heading: 'NIL' },
  { id: 'rights', brief: 'Rights registry', path: '/rights', heading: 'Rights' },
  { id: 'finance', brief: 'Payouts, monetization and royalties', path: '/finance', heading: 'Finance' },
  { id: 'billing', brief: 'Billing', path: '/billing', heading: 'Billing' },
  { id: 'audit', brief: 'Data provenance and the blockchain audit ledger', path: '/audit', heading: 'Audit' },
  { id: 'cases', brief: 'AI monitoring', path: '/cases', heading: 'Cases' },
];
