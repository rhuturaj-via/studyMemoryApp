import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/cards', async (req, res) => {
  try {
    const cards = await prisma.memoryCard.findMany({ orderBy: [{ isFeatured: 'desc' }, { memoryDate: 'desc' }] });
    res.json(cards.map((card) => ({
      ...card,
      masteryWidth: card.masteryScore >= 85 ? 'w-full' : card.masteryScore >= 65 ? 'w-3/4' : card.masteryScore >= 40 ? 'w-1/2' : 'w-1/3',
      difficultyLabel: card.masteryScore >= 85 ? 'Locked in' : card.masteryScore >= 65 ? 'Almost there' : 'Needs a quick review',
    })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to load cards.' });
  }
});

app.get('/api/stats', async (req, res) => {
  try {
    const cards = await prisma.memoryCard.findMany();
    const categories = new Set(cards.map((card) => card.category)).size;
    const masteredCards = cards.filter((card) => card.masteryScore >= 80).length;
    res.json({ totalCards: cards.length, categories, masteredCards });
  } catch (error) {
    res.status(500).json({ error: 'Failed to load stats.' });
  }
});

app.post('/api/cards', async (req, res) => {
  try {
    const { prompt, answer, category, note, memoryDate } = req.body;
    const created = await prisma.memoryCard.create({
      data: {
        prompt,
        answer,
        category,
        note,
        memoryDate: new Date(memoryDate),
        masteryScore: 35,
        isFeatured: false,
      },
    });
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create card.' });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Server running');
});
