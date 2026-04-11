import { User, Goal, ProgressLog, ActivityType, Mood } from '../types';

const activityLabels: Record<ActivityType, string> = {
  walking: 'walk',
  running: 'run',
  strength_training: 'strength session',
  yoga: 'yoga practice',
  hiit: 'HIIT session',
  stretching: 'stretch session',
  other: 'workout',
};

const moodNudges: Record<Mood, string[]> = {
  energized: [
    'That energy is real. Ride it tomorrow.',
    'You showed up energized. That is a gift.',
    'High energy days build unbreakable habits.',
  ],
  good: [
    'Feeling good after a workout is the signal your body is adapting.',
    'Good is great. Consistency beats perfection every time.',
    'Solid effort today. Show up again tomorrow.',
  ],
  tired: [
    'You trained tired. That is the hardest rep of all.',
    'Showing up when tired is where champions are made.',
    'Rest is part of the process. You earned it today.',
  ],
  proud: [
    'That pride is earned. Own it.',
    'Pride after a workout means you pushed your limits.',
    'Remember this feeling next time you want to skip.',
  ],
  neutral: [
    'Neutral days still count. Every rep adds up.',
    'Not every workout needs to feel amazing. Showing up is enough.',
    'Consistency over intensity. You nailed it today.',
  ],
};

const streakNudges = (streak: number): string[] => {
  if (streak >= 30) return [
    'Thirty days. You are elite now.',
    'This is not a streak anymore. It is a lifestyle.',
    'One month of consistency. You are not the same person who started.',
  ];
  if (streak >= 14) return [
    'Two weeks locked in. Your future self will thank you.',
    'Fourteen days of discipline. This is your identity now.',
    'You do not miss days. That is who you are.',
  ];
  if (streak >= 7) return [
    'Seven days strong. A habit is forming.',
    'One full week. This is where it gets real.',
    'Seven in a row is not luck. That is character.',
  ];
  if (streak >= 3) return [
    'Three days straight. You are building momentum.',
    'Day three means you are not dabbling anymore.',
    'The streak is alive. Feed it today.',
  ];
  return [
    'Every streak starts with day one. Keep going.',
    'Show up again tomorrow and the momentum builds.',
    'Small progress still moves the needle.',
  ];
};

const goalTypeNudges: Record<string, string[]> = {
  lose_weight: [
    'Every workout is a vote for the body you are building.',
    'Progress is slow and then it is not. Trust the process.',
  ],
  build_strength: [
    'Strength is earned one rep at a time. You are earning it.',
    'The bar is heavier than last month. That is your proof.',
  ],
  improve_endurance: [
    'Your lungs are adapting. Your heart is getting stronger.',
    'Endurance is built in the boring miles. Today counted.',
  ],
  stay_active: [
    'Movement every day is one of the best gifts you give yourself.',
    'Active people do not feel great because they are lucky. You know why.',
  ],
  general_fitness: [
    'General fitness is the foundation everything else is built on.',
    'You are investing in your future self right now.',
  ],
};

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const nudgeService = {
  getMotivationalNudge(
    user: User,
    goal: Goal,
    latestLog: ProgressLog,
    stats: { streak: number; progressPercent: number }
  ): string {
    const allOptions = [
      ...streakNudges(stats.streak),
      ...moodNudges[latestLog.mood],
      ...(goalTypeNudges[goal.type] || []),
      `You just logged a ${activityLabels[latestLog.activityType]}. ${user.name.split(' ')[0]}, that matters.`,
      `${latestLog.duration} minutes today. That is ${latestLog.duration} minutes toward your goal.`,
      'You do not need a perfect workout. You need a repeatable one.',
      'Small progress still counts. Keep moving.',
      `${Math.round(stats.progressPercent)}% toward your goal. You are getting there.`,
    ];

    return pick(allOptions);
  },

  getDashboardNudge(
    user: User,
    goal: Goal,
    stats: { streak: number; progressPercent: number; workoutsThisWeek: number }
  ): string {
    if (stats.streak === 0) {
      return `Today is a great day to start your streak, ${user.name.split(' ')[0]}. One session changes everything.`;
    }
    const options = [
      ...streakNudges(stats.streak),
      ...(goalTypeNudges[goal.type] || []),
      `${stats.workoutsThisWeek} workout${stats.workoutsThisWeek !== 1 ? 's' : ''} this week. You are showing up.`,
      'Building a habit takes 66 days on average. You are ahead of most people.',
      'The version of you that started this journey is already behind the version you are becoming.',
    ];
    return pick(options);
  },
};
