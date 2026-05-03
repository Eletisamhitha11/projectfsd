const express = require('express');
const auth = require('../middleware/auth');
const { getDB, saveDB } = require('../db');

const router = express.Router();

// Get all problems
router.get('/', async (req, res) => {
  try {
    const db = getDB();
    res.json(db.problems);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get problems by difficulty
router.get('/difficulty/:difficulty', async (req, res) => {
  try {
    const db = getDB();
    const problems = db.problems.filter(p => p.difficulty === req.params.difficulty);
    res.json(problems);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get problem by ID
router.get('/:id', async (req, res) => {
  try {
    const db = getDB();
    const problem = db.problems.find(p => p.id === parseInt(req.params.id));
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }
    res.json(problem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Submit solution (simplified - in real app, would run code)
router.post('/:id/submit', auth, async (req, res) => {
  try {
    const { code, language } = req.body;
    const db = getDB();
    
    const problem = db.problems.find(p => p.id === parseInt(req.params.id));
    const user = db.users.find(u => u.id === req.user.id);

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Simple check - in real app, execute code against test cases
    const isCorrect = Math.random() > 0.5; // Placeholder

    if (isCorrect) {
      // Check if already solved
      const alreadySolved = user.solvedProblems.some(p => p.problemId === problem.id);
      if (!alreadySolved) {
        user.solvedProblems.push({ 
          problemId: problem.id,
          solvedAt: new Date()
        });
        user.xp += problem.xp;

        // Level up logic
        while (user.xp >= user.level * 50) {
          user.level++;
        }

        await saveDB();
      }

      res.json({
        success: true,
        xp: user.xp,
        level: user.level,
        message: 'Solution accepted!'
      });
    } else {
      res.json({
        success: false,
        message: 'Solution incorrect. Try again!'
      });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;