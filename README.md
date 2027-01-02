# 🐴 Multiplication Horses - Browser Game

A fun, interactive educational game to help learn multiplication tables up to 100. Play in your browser!

## 🎮 Features

- **10 Progressive Levels**: Each level increases difficulty
  - Level 1: 2×2 up to Level 10: 11×11
  
- **Multiple Choice Answers**: Choose from 4 random options
  - Correct answer + 3 wrong answers
  - Random order each question
  
- **Flexible Session Length**: Choose 5 or 10 questions per session

- **Points & Leveling System**:
  - 1 point per correct answer
  - Required points to level up = 5 + current level (6 at Level 1) 🐴
  - Wrong answers reset points to 0

- **10-Second Timer**: Race against the clock! (No progress bar)

- **Answer Display**: Large popup showing correct answer

- **Continue or Stop**: After each session, choose to continue or stop

- **Browser Memory**: Your level is saved in browser storage!

- **Horse Theme**: 🐴 Emoji celebrations and horse-themed rewards

- **Responsive Design**: Works on desktop, tablet, and mobile

## 🚀 How to Play

1. **Open** `index.html` in any web browser
2. **Choose** 5 or 10 questions for your session
3. **See** a multiplication problem: "5 × 7 = ?"
4. **Pick** the correct answer from 4 options
5. **Get 5 + your current level consecutive correct answers** to level up! 🐴
6. **After session ends**, choose to continue or stop
7. **Reach Level 10** to win! 🏆

## 📊 Game Rules

- You have **10 seconds** to answer each question
- **Correct answer** = +1 point
- **Wrong answer or timeout** = Lose half of your points (rounded down), correct answer shown
- **5 + current level consecutive correct** = Level up with reward!
- **10 questions** = Session complete
- **Continue or Stop** = Decide after each session
- **Max 10 levels**

## 💾 Browser Storage

Your level is **automatically saved** in your browser! When you come back, you'll start from where you left off.

## 📂 Files

- `index.html` - Main game page
- `style.css` - Game styling and animations
- `script.js` - Game logic and mechanics
- `doc.md` - Original game specification
- `README.md` - This file

## 🎯 Game Levels

| Level | Numbers | Example | Max |
|-------|---------|---------|-----|
| 1 | 2 | 2×2 | 4 |
| 2 | 2-3 | 3×3 | 9 |
| 3 | 2-4 | 4×4 | 16 |
| 4 | 2-5 | 5×5 | 25 |
| 5 | 2-6 | 6×6 | 36 |
| 6 | 2-7 | 7×7 | 49 |
| 7 | 2-8 | 8×8 | 64 |
| 8 | 2-9 | 9×9 | 81 |
| 9 | 2-10 | 10×10 | 100 |
| 10 | 2-11 | 11×11 | 121 |

## 🎓 Learning Goals

- **Bronze**: Reach Level 3
- **Silver**: Reach Level 5
- **Gold**: Reach Level 10 ⭐

## 💡 Tips

- Take your time - you have 10 full seconds!
- Try to calculate mentally first
- Each level repeats similar multiplications
- Wrong answers show you what to practice
- Play regularly for better results
- Choose 10 questions for a longer challenge

## 🛠️ Customization

Edit `script.js` to change game settings:

```javascript
// Game configuration
gameState.totalQuestions = 5;      // Questions per session
const POINTS_TO_LEVEL_UP = 5;      // Added to the current level
gameState.answerTime = 5;          // Seconds per question
gameState.maxLevels = 10;          // Maximum levels
```

## 🌐 Browser Support

Works in all modern browsers:
- Chrome/Edge
- Firefox
- Safari
- Opera
- Mobile browsers

## 📦 Requirements

None! Pure HTML, CSS, and JavaScript. No dependencies needed.

## 🎉 Enjoy!

Have fun learning multiplication with Multiplication Horses! 🐴📚

Your progress is saved automatically in your browser!

---

Made with ❤️ for learning
