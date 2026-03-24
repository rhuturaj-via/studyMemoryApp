import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const cards = [
  {
    prompt: 'What drink order always makes her smile?',
    answer: 'An iced vanilla latte with oat milk and extra cinnamon on top.',
    category: 'Favorite things',
    note: 'She says it tastes like a cozy bookstore morning.',
    memoryDate: new Date('2024-02-10'),
    masteryScore: 92,
    isFeatured: true,
  },
  {
    prompt: 'Where did we have our first long walk together?',
    answer: 'At the riverside trail after dinner, when we stayed out talking until the lights came on.',
    category: 'Important dates',
    note: 'You both stopped for photos near the bridge.',
    memoryDate: new Date('2023-09-18'),
    masteryScore: 88,
    isFeatured: true,
  },
  {
    prompt: 'What tiny thing always helps when she has a hard day?',
    answer: 'A voice note, a snack delivery, and reminding her she does not have to carry everything alone.',
    category: 'Favorite things',
    note: 'Support beats perfect words.',
    memoryDate: new Date('2024-11-03'),
    masteryScore: 74,
    isFeatured: false,
  },
  {
    prompt: 'What trip do we keep daydreaming about?',
    answer: 'A slow week in Kyoto during cherry blossom season with tiny cafés and evening walks.',
    category: 'Dream plans',
    note: 'She wants one day with no schedule at all.',
    memoryDate: new Date('2025-01-14'),
    masteryScore: 67,
    isFeatured: true,
  },
  {
    prompt: 'What inside joke still comes up in random texts?',
    answer: 'The “professional snack inspector” bit from the grocery run.',
    category: 'Inside jokes',
    note: 'Started when she rated every chip flavor like a food critic.',
    memoryDate: new Date('2024-06-22'),
    masteryScore: 58,
    isFeatured: false,
  },
  {
    prompt: 'What compliment lands best with her?',
    answer: 'That she makes people feel safe, seen, and lighter just by being herself.',
    category: 'Favorite things',
    note: 'Specific and sincere always wins.',
    memoryDate: new Date('2024-08-09'),
    masteryScore: 81,
    isFeatured: false,
  }
];

async function main() {
  await prisma.memoryCard.deleteMany();
  await prisma.memoryCard.createMany({ data: cards });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
