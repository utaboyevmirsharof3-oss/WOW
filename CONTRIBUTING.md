# Contributing to LearnAI Nexus

Thank you for your interest in contributing to LearnAI Nexus! We welcome contributions from the community.

## 🤝 How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in [Issues](https://github.com/yourusername/learnai-nexus/issues)
2. If not, create a new issue with:
   - Clear title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Your environment (OS, browser, Node version)

### Suggesting Features

1. Check [existing feature requests](https://github.com/yourusername/learnai-nexus/issues?q=is%3Aissue+is%3Aopen+label%3Aenhancement)
2. Create a new issue with:
   - Clear feature description
   - Use cases and benefits
   - Implementation suggestions (optional)

### Code Contributions

#### Getting Started

1. Fork the repository
2. Clone your fork:
```bash
git clone https://github.com/yourusername/learnai-nexus.git
cd learnai-nexus
```

3. Install dependencies:
```bash
npm install
```

4. Create a branch:
```bash
git checkout -b feature/your-feature-name
```

#### Development Guidelines

**Code Style**
- Use TypeScript for all new code
- Follow existing code style
- Use meaningful variable names
- Add comments for complex logic
- Keep functions small and focused

**Component Guidelines**
```typescript
// Good component structure
'use client'; // Add if using client features

import { useState } from 'react';
import { ComponentType } from './types';

interface ComponentProps {
  title: string;
  onAction?: () => void;
}

export function Component({ title, onAction }: ComponentProps) {
  // Component logic
  return (
    <div>
      {/* Component JSX */}
    </div>
  );
}
```

**Commit Messages**
Follow conventional commits:
```
feat: add new AI agent for quantum physics
fix: resolve voice recognition bug in Safari
docs: update README with deployment instructions
style: format code with prettier
refactor: simplify agent selection logic
test: add tests for speech service
chore: update dependencies
```

#### Adding New AI Agents

1. Open `lib/agents/agent-definitions.ts`
2. Add your agent following this template:
```typescript
{
  id: 'unique-agent-id',
  name: 'Agent Name',
  category: 'appropriate-category',
  description: 'Clear, concise description',
  capabilities: [
    'Capability 1',
    'Capability 2',
    'Capability 3'
  ],
  expertise: [
    'Topic 1',
    'Topic 2',
    'Topic 3'
  ],
  languages: ['en', 'uz', 'es', 'fr', 'de', 'ru', 'zh', 'ja', 'ar', 'hi'],
  icon: '🤖', // Appropriate emoji
  color: '#3B82F6', // Hex color
  model: 'gpt-4', // or 'claude-3-opus', 'gemini-pro'
  prompt: 'Detailed system prompt explaining the agent\'s role',
  examples: [
    {
      input: 'Example question',
      output: 'Example response'
    }
  ]
}
```

#### Adding New Languages

1. Update `lib/i18n/translations.ts`
2. Add language to supported list:
```typescript
{ code: 'xx', name: 'Language', nativeName: 'Native Name' }
```

3. Add complete translations:
```typescript
xx: {
  common: { /* translate all fields */ },
  navigation: { /* translate all fields */ },
  agents: { /* translate all fields */ },
  voice: { /* translate all fields */ },
  learning: { /* translate all fields */ }
}
```

4. Update voice service language mapping in `lib/voice/speech-service.ts`

#### Testing

Before submitting:
```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build test
npm run build

# Manual testing
npm run dev
```

Test your changes:
- [ ] Works on desktop
- [ ] Works on mobile
- [ ] Works in different browsers
- [ ] Voice features work (if applicable)
- [ ] Language switching works (if applicable)
- [ ] No console errors
- [ ] Responsive design maintained

#### Pull Request Process

1. Update documentation if needed
2. Ensure all tests pass
3. Update CHANGELOG.md (if applicable)
4. Create pull request with:
   - Clear title
   - Description of changes
   - Link to related issue
   - Screenshots (if UI changes)

5. Wait for review and address feedback

### Review Process

- PRs require at least one approval
- Maintainers may request changes
- Be patient and responsive to feedback
- Automated checks must pass

## 🏗️ Project Structure

```
learnai-nexus/
├── app/                 # Next.js pages and layouts
│   ├── api/            # API routes
│   ├── agents/         # Agent pages
│   └── ...
├── components/          # React components
│   ├── common/         # Reusable components
│   ├── home/           # Homepage components
│   └── layout/         # Layout components
├── lib/                # Core libraries
│   ├── agents/         # Agent system
│   ├── ai/             # AI services
│   ├── i18n/           # Internationalization
│   └── voice/          # Voice services
└── public/             # Static assets
```

## 📝 Documentation

When adding features, update:
- README.md (if user-facing)
- FEATURES.md (if new feature)
- API documentation (if API changes)
- Code comments (for complex logic)

## 🎨 Design Guidelines

### UI/UX Principles
- Keep it simple and intuitive
- Maintain consistency
- Ensure accessibility
- Mobile-first approach
- Fast and responsive

### Color Palette
- Primary Blue: `#3B82F6`
- Primary Purple: `#8B5CF6`
- Success Green: `#10B981`
- Warning Orange: `#F59E0B`
- Error Red: `#EF4444`

## 🐛 Bug Bounty

We don't currently have a formal bug bounty program, but we acknowledge significant contributions in our releases.

## 📞 Getting Help

- GitHub Discussions: Ask questions and discuss ideas
- Discord: Join our community
- Email: contribute@learnai-nexus.com

## 📜 Code of Conduct

### Our Standards

- Be respectful and inclusive
- Welcome newcomers
- Give constructive feedback
- Focus on what's best for the community
- Show empathy

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or insulting comments
- Publishing private information
- Spam or off-topic content

## 🎉 Recognition

Contributors are recognized in:
- CONTRIBUTORS.md
- Release notes
- Project website
- Social media

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to LearnAI Nexus! Together, we're building the future of education. 🚀
