# 🚀 Quick Start Guide - LearnAI Nexus

Get up and running in 5 minutes!

## Prerequisites

- Node.js 18 or higher
- npm 9 or higher
- Git (for cloning)

Check your versions:
```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 9.0.0 or higher
```

## Step 1: Installation

```bash
# Install all dependencies
npm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- All required libraries

## Step 2: Environment Setup

```bash
# Copy environment template
cp .env.example .env
```

Then edit `.env` and add your API keys:

```env
# At least one AI API key is required (OpenAI recommended)
OPENAI_API_KEY=sk-your-key-here
ANTHROPIC_API_KEY=sk-ant-your-key-here  # Optional
GOOGLE_AI_API_KEY=your-key-here          # Optional
```

### Getting API Keys

**OpenAI (Recommended)**
1. Go to https://platform.openai.com/
2. Sign up or log in
3. Navigate to API Keys
4. Create new secret key
5. Copy and paste into `.env`

**Anthropic (Optional)**
1. Go to https://console.anthropic.com/
2. Sign up or log in
3. Get API key
4. Add to `.env`

**Google AI (Optional)**
1. Go to https://makersuite.google.com/
2. Get API key
3. Add to `.env`

## Step 3: Run Development Server

```bash
npm run dev
```

You should see:
```
▲ Next.js 14.1.0
- Local:        http://localhost:3000
- Ready in 2.3s
```

## Step 4: Open in Browser

Open your browser and navigate to:
```
http://localhost:3000
```

## 🎉 You're Ready!

Now you can:
- ✅ Browse 300+ AI agents
- ✅ Start learning in 30 languages
- ✅ Use voice interaction
- ✅ Track your progress
- ✅ Explore learning paths

## 🎯 First Steps

### 1. Explore the Homepage
- See featured AI agents
- Learn about features
- Check statistics

### 2. Browse AI Agents
- Click "AI Agents" in navigation
- Search or filter by category
- Click any agent to start learning

### 3. Start a Conversation
- Select an AI agent
- Type or speak your question
- Get instant expert responses

### 4. Try Voice Mode
- Click the microphone icon (top right)
- Enable voice mode
- Speak your questions
- Hear responses read aloud

### 5. Change Language
- Click the globe icon (top right)
- Select your preferred language
- Interface switches instantly

## 🛠️ Common Commands

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run type-check   # Check TypeScript types

# Quick restart
Ctrl+C               # Stop server
npm run dev          # Start again
```

## 🔧 Troubleshooting

### Port 3000 Already in Use
```bash
# Use different port
PORT=3001 npm run dev
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

### Environment Variables Not Working
```bash
# Restart dev server after changing .env
Ctrl+C
npm run dev
```

## 📱 Test Different Features

### Test Voice Features
1. Click microphone icon (top right)
2. Allow microphone access
3. Go to any agent
4. Click microphone in chat
5. Speak your question

### Test Multilingual Support
1. Click globe icon
2. Select "O'zbekcha" (Uzbek)
3. Interface switches to Uzbek
4. Chat with agents in Uzbek

### Test Progress Tracking
1. Click "Progress" in navigation
2. View learning statistics
3. See weekly activity chart
4. Check achievements

### Test Search & Filters
1. Go to "AI Agents"
2. Use search bar
3. Try category filters
4. Click agents to learn

## 🚀 Deploy to Production

Once you're ready to deploy:

### Deploy to Vercel (Easiest)
```bash
npm install -g vercel
vercel login
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify login
netlify deploy
```

See `DEPLOYMENT.md` for detailed deployment guides.

## 📚 Learn More

- **README.md**: Complete documentation
- **FEATURES.md**: All features (500+)
- **API_DOCUMENTATION.md**: API reference
- **DEPLOYMENT.md**: Deployment guides
- **CONTRIBUTING.md**: How to contribute

## 💡 Tips & Tricks

### Keyboard Shortcuts (Coming Soon)
- `Ctrl/Cmd + K`: Quick search
- `Ctrl/Cmd + L`: Change language
- `Ctrl/Cmd + V`: Toggle voice mode

### Power User Features
- Bookmark favorite agents
- Create custom learning paths
- Set daily learning goals
- Track streaks

### Best Practices
- Start with one subject
- Practice daily for best results
- Use voice mode while multitasking
- Track your progress weekly

## 🎓 Learning Paths

Recommended starting paths:

**For Beginners:**
1. Choose a subject you're interested in
2. Find the "Beginner" or "Fundamentals" agent
3. Ask: "Where should I start?"

**For Students:**
1. Go to your subject category
2. Select relevant agent
3. Ask homework or concept questions

**For Professionals:**
1. Browse career or business agents
2. Focus on skill development
3. Practice interview questions

**For Language Learners:**
1. Select language learning agent
2. Start with basics
3. Practice daily conversations

## 🌟 Pro Tips

1. **Use Voice Mode**: Learn while doing other tasks
2. **Try Multiple Languages**: See how explanations differ
3. **Follow-Up Questions**: Click suggested questions
4. **Track Progress**: Check dashboard weekly
5. **Explore Categories**: Don't limit yourself
6. **Read Aloud**: Use text-to-speech for long explanations
7. **Mix Agents**: Learn same topic from different agents
8. **Set Goals**: Use progress page to set targets

## 🆘 Need Help?

- **GitHub Issues**: Report bugs or request features
- **Documentation**: Check comprehensive docs
- **Examples**: See code examples in API docs
- **Community**: Join Discord (coming soon)

## ⚡ Quick Reference

| Action | Command/Location |
|--------|------------------|
| Start dev server | `npm run dev` |
| Change language | Globe icon → Select |
| Enable voice | Microphone icon |
| Find agent | AI Agents → Search |
| View progress | Progress page |
| Deploy | See DEPLOYMENT.md |
| Get help | README.md |

## 🎉 Congratulations!

You're now ready to explore the future of education with LearnAI Nexus!

### What to Try First:
1. ✅ Chat with "Calculus Master" about derivatives
2. ✅ Use voice mode with any agent
3. ✅ Switch to your native language
4. ✅ Browse all 300+ agents
5. ✅ Check your progress dashboard

---

**Happy Learning! 🚀**

*Questions? Check the full documentation or open an issue on GitHub.*
