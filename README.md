# 🌸 Pomodoro Flower

A beautiful, motivational study app where you grow a flower 🌺 by studying consistently. Each hour of focused work adds a petal to your bloom. Simple, elegant, and totally addictive.

---

## ✨ What is This?

This is a **Pomodoro timer** meets **visual progress tracker**. Here's how it works:

- **Enter your name and gender** (no signup needed!)
- **Start studying** - Click the timer and study for 1 hour
- **Earn a petal** - After 1 hour of focused work, a beautiful lavender petal grows on your flower
- **Build momentum** - Complete 5 hours of study to get your full blooming flower
- **Get motivated** - When you finish, see a personalized celebration message
- **Track everything** - Your progress saves automatically

---

## 🎨 Features

✅ **Glass Morphism Design** - Modern, elegant UI that's soft on the eyes
✅ **Lavender & White Color Scheme** - Calming and beautiful
✅ **Auto-Restart Timer** - Automatically resets after each petal
✅ **Beautiful Flower Animation** - Watch your flower bloom in real-time
✅ **Mint Green Stem** - Nice contrast with lavender petals
✅ **Progress Tracking** - Your progress saves automatically to localStorage
✅ **No Login Required** - Just enter your name and start!
✅ **Motivational Messages** - Get encouraging text when you complete all 5 petals
✅ **Reset Anytime** - Clear your progress and start fresh with one click

---

## 📱 How to Use

### Quick Start

1. Open the app
2. Enter your name
3. Choose your gender (He/Him, She/Her, They/Them)
4. Click "Start Growing"
5. Click the "▶ Start" button
6. Study for 1 hour
7. First petal grows! 🎉
8. Timer auto-restarts for the next petal
9. Repeat 5 times for a fully bloomed flower

### Controls

- **▶ Start / ⏸ Pause** - Control the timer
- **↻ Reset** - Clear all petals and start fresh
- **Start a New Bloom** - After completion, start over

---

## 🚀 Live Demo

Check it out live: https://bloom-study.netlify.app/

---

## 💻 Tech Stack

- **React** - UI framework
- **JavaScript** - Logic and interactivity
- **CSS** - Glass morphism styling
- **SVG** - Flower visualization
- **localStorage** - Progress tracking

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js and npm installed

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/YOUR-USERNAME/pomodoro-flower.git
cd pomodoro-flower
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

---

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized build in the `build` folder.

---

## 🌐 Deployment

This project is deployed on **Netlify** with auto-deployment from GitHub.

To deploy your own version:

1. Push your code to GitHub
2. Sign up on [Netlify](https://netlify.com)
3. Connect your GitHub repository
4. Netlify will auto-deploy on every push!

---

## 🎯 How Long is 1 Petal?

Currently, **1 petal = 1 hour** of study time.

This means:
- 1st petal: 1 hour
- 2nd petal: 2 hours total
- 3rd petal: 3 hours total
- 4th petal: 4 hours total
- Full flower: 5 hours total

---

## 🧠 Why This Works

1. **Visual Progress** - Watching your flower grow is incredibly motivating
2. **Gamification** - Earning petals makes studying feel like a game
3. **Auto-Restart** - No need to manually restart; timer does it for you
4. **Beautiful Design** - You'll actually want to open the app
5. **No Pressure** - Pause anytime, reset anytime, no judgment

---

## 🔧 Customization

Want to change something? Here's what you can easily modify:

### Change Timer Duration
Edit the `timeRemaining` state in `App.js`:
```javascript
const [timeRemaining, setTimeRemaining] = useState(3600); // in seconds
```
- 300 = 5 minutes
- 1800 = 30 minutes
- 3600 = 1 hour

### Change Colors
Look for hex colors like `#d9b8d6` (lavender) in `App.js` and replace them.

### Change Petal Count
Edit the `petals` array to add or remove petals.

---

## 📝 File Structure

```
pomodoro-flower/
├── src/
│   ├── App.js          # Main app component
│   ├── index.js        # Entry point
│   └── index.css       # Global styles
├── package.json        # Dependencies
└── README.md          # This file!
```

---

## 🐛 Issues?

If something isn't working:

1. Check the browser console (F12)
2. Make sure localStorage is enabled
3. Try refreshing the page
4. Clear browser cache and try again

---

## 💡 Future Ideas

- Add sound effects when petals grow
- Add different flower types
- Add competitive leaderboards
- Add customizable timer durations
- Add break reminders
- Add mobile app version

---

## 📄 License

This project is open source and available for personal use. Feel free to fork, modify, and use it however you like!

---

## 🙏 Made with Love

Created to help students stay motivated and consistent with their studies. If this app helped you, consider sharing it with friends!

---

## 🌸 Let's Grow Something Beautiful

Start studying. Grow your flower. Change your habits. 

**Your future self will thank you.** 🌺

---

**Happy studying!** 💜
