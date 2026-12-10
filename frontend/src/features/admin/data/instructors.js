/**
 * Mock instructor records.
 * "Pending" is used the moment an instructor is onboarded by email and
 * hasn't accepted their invite / set up a profile yet.
 */
export const instructorsData = [
  {
    id: 'INS-3001',
    name: 'Rajesh Kulkarni',
    email: 'rajesh.kulkarni@skillup.com',
    expertise: 'Full Stack Development',
    coursesAssigned: 2,
    joinedDate: '11 Jan, 2026',
    status: 'Active',
  },
  {
    id: 'INS-3002',
    name: 'Sneha Reddy',
    email: 'sneha.reddy@skillup.com',
    expertise: 'Data Analytics',
    coursesAssigned: 1,
    joinedDate: '04 Mar, 2026',
    status: 'Active',
  },
  {
    id: 'INS-3003',
    name: 'Manoj Pillai',
    email: 'manoj.pillai@skillup.com',
    expertise: 'Java Programming',
    coursesAssigned: 3,
    joinedDate: '19 Nov, 2025',
    status: 'Active',
  },
  {
    id: 'INS-3004',
    name: 'Aarti Singh',
    email: 'aarti.singh@skillup.com',
    expertise: 'UI/UX Design',
    coursesAssigned: 0,
    joinedDate: '20 Sep, 2026',
    status: 'Pending',
  },
];
