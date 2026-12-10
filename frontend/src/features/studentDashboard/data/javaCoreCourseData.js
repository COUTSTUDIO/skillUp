/**
 * Mock workflow data for the Java Core active course.
 * Replace each section with its backend response when those endpoints exist.
 */
export const javaCoreCourseData = {
  course: {
    slug: 'java-programming',
    instructor: 'Neeraj Sir',
  },

  schedule: {
    days: ['Monday', 'Wednesday', 'Friday'],
    time: '19:00',
    timeZone: 'Asia/Kolkata',
  },

  liveClass: {
    topic: 'Java Core Live Class',
    platform: 'Google Meet',
    meetUrl: 'https://meet.google.com/aqc-ghky-irv',
  },

  // These are mock attendance totals representing classes already conducted.
  // Scheduled future classes are calculated separately and never included here.
  attendance: {
    conductedClasses: 20,
    attendedClasses: 16,
  },

  assignments: [
    {
      id: 'java-a1',
      title: 'Java Core Assignment 1',
      description: 'Complete the assignment provided by your instructor.',
      deadline: '2026-10-15T23:59:00+05:30',
      acceptedTypes: ['.pdf', '.doc', '.docx'],
      submission: {
        status: 'Not Submitted',
        fileName: null,
        submittedAt: null,
      },
    },
  ],

  syllabus: [
    {
      id: 'java-module-1',
      title: 'Module 1 — Java Fundamentals',
      state: 'upcoming',
      topics: [
        'Introduction to Java', 'Features of Java', 'JDK, JRE, JVM', 'Java program structure',
        'Compilation and execution', 'Variables and constants', 'Data types', 'Type casting',
        'Operators', 'Input and output', 'Comments and documentation', 'Command-line arguments',
      ],
    },
    {
      id: 'java-module-2',
      title: 'Module 2 — Control Flow & Methods',
      state: 'upcoming',
      topics: [
        'Conditional statements: if, if-else, nested if, switch', 'Loops: for, while, do-while',
        'Nested loops', 'break and continue', 'Methods', 'Method parameters and return values',
        'Method overloading', 'Recursion', 'Variable scope',
      ],
    },
    {
      id: 'java-module-3',
      title: 'Module 3 — Object-Oriented Programming',
      state: 'upcoming',
      topics: [
        'Classes and Objects', 'Constructors', 'Constructor overloading', 'this keyword',
        'Encapsulation', 'Inheritance', 'Types of inheritance', 'Method overriding', 'Polymorphism',
        'Compile-time vs runtime polymorphism', 'Abstraction', 'Abstract classes', 'Interfaces',
        'Multiple inheritance through interfaces', 'super keyword', 'final keyword', 'Access modifiers',
      ],
    },
    {
      id: 'java-module-4',
      title: 'Module 4 — Packages, Static & Inner Classes',
      state: 'upcoming',
      topics: [
        'Packages', 'Import statements', 'Access control across packages', 'static variables',
        'static methods', 'Static blocks', 'Nested classes', 'Inner classes', 'Anonymous classes',
        'Enum', 'Wrapper classes', 'Autoboxing and unboxing',
      ],
    },
    {
      id: 'java-module-5',
      title: 'Module 5 — String Handling',
      state: 'upcoming',
      topics: [
        'String fundamentals', 'String class', 'String immutability', 'String pool',
        'String comparison', 'Common String methods', 'StringBuilder', 'StringBuffer',
        'String vs StringBuilder vs StringBuffer', 'String manipulation problems',
      ],
    },
    {
      id: 'java-module-6',
      title: 'Module 6 — Arrays',
      state: 'upcoming',
      topics: [
        'One-dimensional arrays', 'Multidimensional arrays', 'Array initialization', 'Array traversal',
        'Searching', 'Sorting', 'Arrays of objects', 'Arrays utility class', 'Common array problems',
      ],
    },
    {
      id: 'java-module-7',
      title: 'Module 7 — Exception Handling',
      state: 'upcoming',
      topics: [
        'Errors vs exceptions', 'Exception hierarchy', 'try', 'catch', 'finally', 'throw', 'throws',
        'Multiple catch blocks', 'Nested try-catch', 'Checked exceptions', 'Unchecked exceptions',
        'Custom exceptions', 'Exception propagation', 'Exception handling best practices',
      ],
    },
    {
      id: 'java-module-8',
      title: 'Module 8 — Java Collections Framework',
      state: 'upcoming',
      topics: [
        'Collection Framework overview', 'Collection vs Collections',
        'List: ArrayList, LinkedList, Vector, Stack',
        'Set: HashSet, LinkedHashSet, TreeSet', 'Queue: PriorityQueue, Deque',
        'Map: HashMap, LinkedHashMap, TreeMap, Hashtable', 'Iterator', 'ListIterator',
        'Comparable', 'Comparator', 'Sorting collections', 'Choosing the appropriate collection',
      ],
    },
    {
      id: 'java-module-9',
      title: 'Module 9 — Functional Programming',
      state: 'upcoming',
      topics: [
        'Functional interfaces', 'Lambda expressions', 'Method references', 'Predicate', 'Consumer',
        'Supplier', 'Function', 'forEach', 'Stream API', 'Intermediate operations',
        'Terminal operations', 'filter', 'map', 'sorted', 'reduce', 'collect', 'Optional',
      ],
    },
    {
      id: 'java-module-10',
      title: 'Module 10 — Multithreading & Concurrency',
      state: 'upcoming',
      topics: [
        'Process vs thread', 'Thread lifecycle', 'Creating threads', 'Thread class', 'Runnable',
        'Thread priorities', 'sleep()', 'join()', 'Synchronization', 'Race conditions', 'Deadlock',
        'Inter-thread communication', 'Executor Framework', 'Thread pools', 'Callable and Future',
        'Concurrent collections',
      ],
    },
    {
      id: 'java-module-11',
      title: 'Module 11 — File Handling & I/O',
      state: 'upcoming',
      topics: [
        'Java I/O architecture', 'Byte streams', 'Character streams', 'File', 'FileInputStream',
        'FileOutputStream', 'FileReader', 'FileWriter', 'Buffered streams', 'Serialization',
        'Deserialization', 'Try-with-resources',
      ],
    },
    {
      id: 'java-module-12',
      title: 'Module 12 — Advanced Core Java Concepts',
      state: 'upcoming',
      topics: [
        'Reflection API', 'Annotations', 'Nested and anonymous classes', 'Immutable classes',
        'Design principles', 'Object cloning', 'equals() and hashCode()', 'toString()',
        'Java Records', 'Sealed classes', 'Modern Java features',
      ],
    },
    {
      id: 'java-module-13',
      title: 'Module 13 — Core Java Interview Preparation',
      state: 'upcoming',
      topics: [
        'Java fundamentals interview questions', 'OOP interview questions', 'String and array problems',
        'Collections interview questions', 'Exception handling questions', 'Multithreading questions',
        'Java 8+ interview questions', 'Coding problems', 'Debugging exercises',
        'Output-based questions', 'Scenario-based questions', 'Mock technical interviews',
      ],
    },
  ].map((module) => ({ ...module, resources: [] })),

  courseOutcomes: [
    'Build applications using Core Java',
    'Apply OOP principles effectively',
    'Work with Collections',
    'Handle exceptions and files',
    'Use Lambda expressions and Stream API',
    'Implement multithreaded applications',
    'Understand advanced Java concepts',
    'Solve Java-based coding problems',
    'Prepare for Core Java technical interviews',
    'Build a strong foundation for Spring Boot and Full Stack Java development',
  ],
};

const DAY_INDEX = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
};

function atScheduleTime(date, time) {
  const [hours, minutes] = time.split(':').map(Number);
  const occurrence = new Date(date);
  occurrence.setHours(hours, minutes, 0, 0);
  return occurrence;
}

/** Return the next scheduled live class, calculated from the current time. */
export function getNextLiveClass(schedule, now = new Date()) {
  const targetDays = schedule.days.map((day) => DAY_INDEX[day]);
  const candidates = Array.from({ length: 8 }, (_, offset) => {
    const date = new Date(now);
    date.setDate(now.getDate() + offset);
    return atScheduleTime(date, schedule.time);
  }).filter((date) => targetDays.includes(date.getDay()) && date > now);

  return candidates[0] ?? null;
}

/** Generate schedule occurrences after now, without duplicating a class list. */
export function getUpcomingClasses(schedule, count = 5, now = new Date()) {
  const classes = [];
  const horizon = new Date(now);
  horizon.setDate(horizon.getDate() + 21);

  for (let offset = 0; offset <= 21 && classes.length < count; offset += 1) {
    const date = new Date(now);
    date.setDate(now.getDate() + offset);
    if (!schedule.days.includes(Object.keys(DAY_INDEX).find((day) => DAY_INDEX[day] === date.getDay()))) {
      continue;
    }

    const startsAt = atScheduleTime(date, schedule.time);
    if (startsAt > now && startsAt <= horizon) {
      classes.push({
        id: startsAt.toISOString(),
        startsAt,
        topic: javaCoreCourseData.liveClass.topic,
        platform: javaCoreCourseData.liveClass.platform,
        meetUrl: javaCoreCourseData.liveClass.meetUrl,
      });
    }
  }

  return classes;
}
