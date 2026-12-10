
/**
 * portfolioData.js
 *
 * Central source of truth for all public-facing website content.
 * Keep business content here so the UI remains independent from
 * marketing copy and can later be connected to a CMS/API.
 */


export const brand = {
  name: 'SkillUp',
  tagline: 'Learn practical technology skills. Build real projects. Prepare for your career.',
  description:
    'A technology skill enhancement and training platform focused on practical learning, hands-on projects, mentorship, and career assistance for students and aspiring technology professionals.',
 longDescription:
  'From learning to career preparation, we help students build industry-ready technology skills through practical training, project work, mentorship, and career guidance.',
  location: 'Karol Bagh, New Delhi, Delhi, India',
  learningModes: ['Online', 'Offline'],
  contact: {
    phone: '[CLIENT PHONE]',
    whatsapp: '[CLIENT WHATSAPP]',
    email: '[CLIENT EMAIL]',
    hours: '[CLIENT HOURS]',
  },
  socialLinks: {},
};

export const navLinks = [
  { label: 'Home', href: '/' },
   { label: 'Courses', href: '#courses' },
  { label: 'Career Support', href: '#career-support' },
  { label: 'About', href: '#about' },
];

export const hero = {
  eyebrow: 'Technology Training & Career Development',

  headline: 'Learn skills that',
  headlineAccent: 'move your career forward.',

  supporting:
    'Build practical technology skills through structured courses, hands-on projects, expert mentorship, and dedicated career assistance.',

  primaryCta: {
    label: 'Explore Courses',
    href: '#courses',
  },

  secondaryCta: {
    label: 'Talk to an Advisor',
    href: '#contact',
  },

};

export const trust = {
  statement:
    'We believe technology education should go beyond watching lectures. Students learn by practicing, building projects, receiving feedback, and getting guidance throughout their learning journey.',

  stats: [],
  partners: ['Google', 'Microsoft', 'Deloitte', 'Amazon', 'TCS', 'Infosys', 'Salesforce'],
};

export const offerings = [
  {
    title: 'Structured Technology Courses',

    description:
      'Learn through structured programs designed around practical technology skills, with clear learning paths, modules, assignments, assessments, and projects.',

    detail: 'Structured learning paths',
  },

  {
    title: 'Hands-On Projects',

    description:
      'Apply what you learn through practical projects that help you develop problem-solving ability, implementation experience, and a stronger portfolio.',

    detail: 'Project-based learning',
  },

  {
    title: 'Mentorship & Personal Guidance',

    description:
      'Get direct guidance from instructors and mentors for technical doubts, project reviews, career decisions, interview preparation, and other learning needs.',

    detail: '1-to-1 mentorship available',
  },

  {
    title: 'Career & Internship Assistance',

    description:
      'Prepare for your next opportunity through resume reviews, profile improvement, mock interviews, technical preparation, career counselling, and job or internship assistance.',

    detail: 'Career support throughout the journey',
  },
];

export const studentMarquee = {
  headline: 'Meet our students',
  description: 'Students building practical skills through guided learning and real projects.',
  images: [
    { id: 'student-1', src: '/images/student1.jpg', alt: 'SkillUp student' },
    { id: 'student-2', src: '/images/student2.jpg', alt: 'SkillUp student' },
    { id: 'student-3', src: '/images/student3.jpg', alt: 'SkillUp student' },
    { id: 'student-4', src: '/images/student4.jpg', alt: 'SkillUp student' },
    { id: 'student-5', src: '/images/student5.jpg', alt: 'SkillUp student' },
    { id: 'student-6', src: '/images/student6.jpg', alt: 'SkillUp student' },
  ],
};

export const featuredCourses = [
  {
    category: 'Development',
    image: '/images/Java-Full-Stack.png',
    title: 'Full Stack Development',
    description:
      'Build practical full stack web development skills through structured learning, guided projects, and hands-on implementation across frontend and backend technologies.',
    level: 'Beginner friendly',
    duration: '24 weeks',
    format: 'Online/offline',
    location: 'Online',
    price: '₹24,999',
    seats: 'Admissions open',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PostgreSQL'],
    features: ['Structured curriculum', 'Guided projects', 'Mentorship', 'Career assistance'],
    certificate: 'For eligible programs',
    mentorship: true,
    careerSupport: true,
    accent: 'primary',
  },
  {
    category: 'Programming',
    image: '/images/core-java.png',
    title: 'Java Programming',
    description:
      'Develop a strong foundation in Java programming, object-oriented programming, collections, SQL, and backend development with Spring Boot through structured practical learning.',
    level: 'Beginner',
    duration: '16 weeks',
    format: 'Online/offline',
    location: 'Karol Bagh, New Delhi',
    price: '₹18,999',
    seats: 'New batch soon',
    technologies: ['Java', 'OOP', 'Collections', 'SQL', 'Spring Boot'],
    features: ['Classroom learning', 'Practical assignments', 'Mentorship', 'Career assistance'],
    certificate: 'For eligible programs',
    mentorship: true,
    careerSupport: true,
    accent: 'secondary',
  },
  {
    category: 'Data',
    image: '/images/python.jpg',
    title: 'Data Analytics',
    description:
      'Develop practical data analytics skills using Excel, SQL, Python, Power BI, and data visualization through hands-on projects.',
    level: 'Intermediate',
    duration: '20 weeks',
    format: 'Online/offline',
    location: 'Online',
    price: '₹21,999',
    seats: 'Admissions open',
    technologies: ['Excel', 'SQL', 'Python', 'Power BI'],
    features: ['Structured curriculum', 'Hands-on projects', 'Mentorship', 'Career assistance'],
    certificate: 'For eligible programs',
    mentorship: true,
    careerSupport: true,
    accent: 'primary',
  },
  {
    category: 'Design',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80',
    title: 'UI/UX Design',
    description:
      'Learn user research, wireframing, interface design, prototyping, design systems, and case-study development through practical design projects.',
    level: 'Beginner friendly',
    duration: '12 weeks',
    format: 'Online/offline',
    location: 'Karol Bagh, New Delhi',
    price: '₹14,999',
    seats: 'Admissions open',
    technologies: ['User research', 'Figma', 'Prototyping', 'Design systems'],
    features: ['Classroom learning', 'Practical projects', 'Mentorship', 'Career assistance'],
    certificate: 'For eligible programs',
    mentorship: true,
    careerSupport: true,
    accent: 'secondary',
  },
];

export const learningStages = [
  {
    stage: 'Explore',

    summary: 'Find the right learning path.',

    description:
      'Explore the available courses, understand the curriculum, learning format, duration, batch details, and choose a program that matches your goals.',
  },

  {
    stage: 'Learn',

    summary: 'Build your technical foundation.',

    description:
      'Follow a structured curriculum through lessons, classes, learning resources, assignments, assessments, and instructor guidance.',
  },

  {
    stage: 'Practice',

    summary: 'Turn concepts into practical skills.',

    description:
      'Practice through exercises, assignments, assessments, and continuous feedback so that learning goes beyond passive content consumption.',
  },

  {
    stage: 'Build',

    summary: 'Create projects you can demonstrate.',

    description:
      'Apply your knowledge through practical projects, milestones, reviews, and feedback while building a portfolio of demonstrable work.',
  },

  {
    stage: 'Review',

    summary: 'Receive feedback and guidance.',

    description:
      'Receive feedback from instructors and mentors through project reviews, technical doubt solving, and individual guidance.',
  },

  {
    stage: 'Prepare',

    summary: 'Get ready for your next step.',

    description:
      'Improve your professional profile and prepare for interviews and suitable job or internship opportunities with career assistance.',
  },
];

export const differentiators = {
  headline: 'One platform for your learning journey',

  description:
    'Plan your next step, build relevant skills, practice through projects, get guidance when you need it, and prepare for professional opportunities from one connected learning experience.',

  points: [
    {
      title: 'Find Your Roadmap',

      description:
        'Choose a learning path based on your goals, current level, preferred technology, and the kind of work you want to pursue.',
    },

    {
      title: 'Build Practical Skills',

      description:
        'Develop your foundation through structured lessons, exercises, assignments, assessments, and guided technical practice.',
    },

    {
      title: 'Practice Through Projects',

      description:
        'Apply what you learn to practical projects, receive reviews, and build work that helps demonstrate your understanding.',
    },

    {
      title: 'Get Guidance Along the Way',

      description:
        'Access instructor and mentor support for technical doubts, project reviews, resume improvement, career decisions, and mock interviews.',
    },

    {
      title: 'Prepare for Your Next Step',

      description:
        'Improve your professional profile and prepare for interviews, job assistance, internship assistance, and future learning with structured career support.',
    },
  ],
};

export const projects = [];

export const testimonials = [];

export const careerSupport = {
  headline: 'Support beyond the classroom',

  description:
    'Learning does not end when the course content is completed. Students can receive structured assistance to improve their professional profile and prepare for job and internship opportunities.',

  services: [
    {
      title: 'Resume Review',
      description:
        'Get feedback on resume structure, content, projects, technical skills, and presentation.',
    },

    {
      title: 'GitHub & LinkedIn Review',
      description:
        'Improve your professional profiles and present your technical work more effectively.',
    },

    {
      title: 'Mock Interviews',
      description:
        'Practice technical and HR interviews in a structured environment and receive feedback.',
    },

    {
      title: 'Technical Interview Preparation',
      description:
        'Prepare for technical interviews through problem-solving practice, project discussions, and technology-specific preparation.',
    },

    {
      title: 'Career Counselling',
      description:
        'Get guidance on career direction, skill development, interview preparation, and next steps.',
    },

    {
      title: 'Job & Internship Assistance',
      description:
        'Receive guidance and assistance while pursuing suitable job and internship opportunities.',
    },
  ],
};

export const mentorship = {
  headline: 'Get guidance from experienced mentors',

  description:
    'Students can book one-to-one sessions for technical doubts, project reviews, career guidance, resume reviews, and mock interviews.',

  sessionTypes: [
    'Technical Doubt',
    'Project Review',
    'Career Guidance',
    'Mock Interview',
    'Resume Review',
  ],
};

export const platform = {
  headline: 'Everything in one student portal',

  description:
    'Students can manage their complete learning journey from one place.',

  features: [
    'Dashboard',
    'My Courses',
    'Course & Batch Information',
    'Learning Progress',
    'Classes & Schedule',
    'Attendance',
    'Assignments',
    'Assessments',
    'Projects',
    'Mentorship',
    'Career Assistance',
    'Certificates',
    'Payments & Invoices',
    'Notifications',
    'Support',
  ],
};

export const finalCta = {
  headline: "Let's talk about your learning goals",

  supporting:
    'Have questions about courses, batches, learning modes, mentorship, or career assistance? Talk to our team and find the right learning path for you.',

  primaryCta: {
    label: 'Explore Courses',
    href: '#courses',
  },

  secondaryCta: {
    label: 'Contact Us',
    href: '#contact',
  },

  note: 'Career assistance does not mean guaranteed employment.',
};

export const footer = {
  description:
    'Technology training and skill development focused on practical learning, hands-on projects, mentorship, and career assistance.',

  columns: [
    {
      title: 'Courses',

      links: [
        {
          label: 'All Courses',
          href: '#courses',
        },

        {
          label: 'Upcoming Batches',
          href: '#batches',
        },

        {
          label: 'Projects',
          href: '#projects',
        },
      ],
    },

    {
      title: 'Career',

      links: [
        {
          label: 'Career Assistance',
          href: '#career-support',
        },

        {
          label: 'Mentorship',
          href: '#mentorship',
        },

        {
          label: 'Internship Assistance',
          href: '#career-support',
        },

        {
          label: 'Job Assistance',
          href: '#career-support',
        },
      ],
    },

    {
      title: 'Company',

      links: [
        {
          label: 'About Us',
          href: '#about',
        },

        {
          label: 'Our Projects',
          href: '#projects',
        },

        {
          label: 'Contact',
          href: '#contact',
        },

        {
          label: 'FAQ',
          href: '#faq',
        },
      ],
    },
  ],

  social: [],

  legal: [
    {
      label: 'Privacy Policy',
      href: '/privacy-policy',
    },

    {
      label: 'Terms & Conditions',
      href: '/terms',
    },

    {
      label: 'Refund Policy',
      href: '/refund-policy',
    },
  ],
};
