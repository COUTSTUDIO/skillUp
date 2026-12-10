/**
 * studentData.js
 *
 * Mock data for the student dashboard. Colours are expressed as design-token
 * keys (`accent`), never hex values, so the theme stays the single source of
 * truth. Swap this file for an API response when the backend exists.
 */

export const studentData = {
  profile: {
    name: 'Piyush',
    role: 'Undergraduate Student',
    notifications: 3,
  },

  // Summary cards in the right rail. Add an `href` to make one a link.
  overview: [
    { id: 'courses', label: 'Active courses', value: '5', icon: 'layers', href: '#my-courses' },
    { id: 'hours', label: 'Learning hours', value: '44', icon: 'clock' },
  ],

  courses: [
    {
      id: 'cs101',
      title: 'Data Structures & Algorithms',
      instructor: 'Dr. Sarah Jenkins',
      progress: 75,
      materials: 12,
      nextClass: 'Mon, 10:00 AM',
      image: '/images/DSA.png',
      imagePosition: '78% center',
      accent: 'yellow',
    },
    {
      id: 'cs102',
      title: 'Web Development Fundamentals',
      instructor: 'Prof. Mark Ramirez',
      progress: 90,
      materials: 9,
      nextClass: 'Tue, 2:00 PM',
      image: '/images/Java-Full-Stack.png',
      imagePosition: 'left center',
      accent: 'secondary',
    },
    {
      id: 'math201',
      title: 'Linear Algebra',
      instructor: 'Dr. Alan Turing',
      progress: 45,
      materials: 8,
      nextClass: 'Wed, 11:30 AM',
      accent: 'pink',
    },
  ],

  newEnrollments: [
    {
      id: 'py101',
      title: 'Python Programming Fundamentals',
      materials: 10,
      tags: ['Programming', 'Beginner'],
      status: 'Not started',
      image: '/images/python.jpg',
      accent: 'primary',
    },
    {
      id: 'java101',
      title: 'Core Java Programming',
      materials: 8,
      tags: ['Programming', 'Beginner'],
      status: 'Not started',
      image: '/images/core-java.png',
      accent: 'pink',
    },
    {
      id: 'cpp101',
      title: 'C++ Programming Essentials',
      materials: 12,
      tags: ['Programming', 'Intermediate'],
      status: 'Not started',
      image: '/images/C++.png',
      accent: 'secondary',
    },
  ],

  schedule: [
    { id: 's1', time: '09:00 AM', title: 'Data Structures Lecture', room: 'Hall B' },
    { id: 's2', time: '11:30 AM', title: 'Linear Algebra Workshop', room: 'Lab 4' },
    { id: 's3', time: '02:00 PM', title: 'Web Dev Mentorship Session', room: 'Online' },
  ],

  recentActivity: [
    { id: 'act1', type: 'grade', text: 'Grade posted: 98% in Midterm Exam', time: '2 hours ago' },
    { id: 'act2', type: 'submission', text: 'Submitted Quiz 3: Responsive Design', time: '1 day ago' },
    { id: 'act3', type: 'announcement', text: 'New lecture notes uploaded in CS101', time: '2 days ago' },
  ],
};