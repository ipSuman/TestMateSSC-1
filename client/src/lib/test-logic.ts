import { TestType } from "@shared/schema";

export const testConfigs = {
  square: {
    title: 'Square Test',
    description: 'Calculate squares of numbers from 14 to 30',
    example: '15² = ?',
    icon: 'fas fa-square',
    color: 'from-blue-500 to-blue-600',
    badgeColor: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
  },
  cube: {
    title: 'Cube Test', 
    description: 'Calculate cubes of numbers from 11 to 20',
    example: '12³ = ?',
    icon: 'fas fa-cube',
    color: 'from-purple-500 to-purple-600',
    badgeColor: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
  },
  reverseSquare: {
    title: 'Square Root Test',
    description: 'Find square roots of perfect squares', 
    example: '√225 = ?',
    icon: 'fas fa-square-root-alt',
    color: 'from-green-500 to-green-600',
    badgeColor: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
  },
  reverseCube: {
    title: 'Cube Root Test',
    description: 'Find cube roots of perfect cubes',
    example: '∛1728 = ?', 
    icon: 'fas fa-square-root-alt',
    color: 'from-orange-500 to-orange-600',
    badgeColor: 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300'
  },
  triplets: {
    title: 'Triplets Test',
    description: 'Complete Pythagorean triplets',
    example: '3, 4, ?',
    icon: 'fas fa-triangle', 
    color: 'from-red-500 to-red-600',
    badgeColor: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
  },
  alphabet: {
    title: 'Alphabet Test',
    description: 'Find the position of given letters',
    example: 'M = ?',
    icon: 'fas fa-font',
    color: 'from-indigo-500 to-indigo-600', 
    badgeColor: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
  },
  letter: {
    title: 'Letter Test',
    description: 'Find the letter at given position',
    example: '13th = ?',
    icon: 'fas fa-spell-check',
    color: 'from-teal-500 to-teal-600',
    badgeColor: 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300'
  }
} as const;

export function getRandomTestType(): TestType {
  const testTypes: TestType[] = ['square', 'cube', 'reverseSquare', 'reverseCube', 'triplets', 'alphabet', 'letter'];
  return testTypes[Math.floor(Math.random() * testTypes.length)];
}

export function getPerformanceMessage(percentage: number): { emoji: string; message: string } {
  if (percentage >= 90) {
    return {
      emoji: '🏆',
      message: 'Outstanding! You\'re a math champion!'
    };
  } else if (percentage >= 80) {
    return {
      emoji: '🌟', 
      message: 'Excellent work! Keep up the great performance!'
    };
  } else if (percentage >= 70) {
    return {
      emoji: '👍',
      message: 'Good job! A bit more practice will make you perfect!'
    };
  } else if (percentage >= 60) {
    return {
      emoji: '📚',
      message: 'Not bad! Review the concepts and try again!'
    };
  } else {
    return {
      emoji: '💪',
      message: 'Don\'t give up! Practice makes perfect!'
    };
  }
}

export function getRandomPositiveEmoji(): string {
  const emojis = ['🎉', '🥳', '🎊', '🌟', '⭐', '💪', '😎', '🔥'];
  return emojis[Math.floor(Math.random() * emojis.length)];
}

export function formatTime(milliseconds: number): string {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}
