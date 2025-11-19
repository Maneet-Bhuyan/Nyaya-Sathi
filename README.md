# NyayaSathi - Legal Aid Chatbot

A comprehensive voice-first multilingual legal guidance platform built with Next.js, designed to empower rural and low-income users, especially women, with accessible legal assistance.

## 🎯 Goal

Empower rural and low-income users, especially women, with a voice-first multilingual legal guidance platform that provides accessible legal assistance in their native language.

## ✨ Features

- **Voice-based Legal Q&A Chatbot** - Interactive voice interface using Web Speech API
- **Multilingual Support** - English, Hindi, and Kannada using i18next
- **Guided Legal Flows** for:
  - Domestic violence
  - Dowry harassment
  - Land/property disputes
  - Cyberbullying
- **Voice Input/Output** - Browser's Web Speech API integration
- **Data Storage** - Supabase for user sessions and complaint drafts
- **PDF Generation** - Download complaint documents using html2pdf.js
- **Emergency Contacts** - Quick access to legal aid and helplines
- **Responsive Design** - Mobile-first UI with smooth animations
- **Anonymous Usage** - No mandatory registration required

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Internationalization**: i18next and react-i18next
- **Database**: Supabase (free tier)
- **PDF Generation**: html2pdf.js
- **Voice**: Web Speech API (SpeechRecognition & SpeechSynthesis)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📁 Project Structure

\`\`\`
nyayasathi-legal-aid/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── emergency-helpline-panel.tsx
│   ├── i18n-provider.tsx
│   ├── language-selector.tsx
│   ├── legal-flow-card.tsx
│   ├── pdf-complaint-form.tsx
│   └── voice-chat-box.tsx
├── lib/
│   ├── i18n.ts               # i18next configuration
│   ├── legal-responses.ts    # Local legal knowledge base
│   ├── supabase.ts          # Supabase client and helpers
│   └── utils.ts             # Utility functions
├── locales/
│   ├── en.json              # English translations
│   ├── hi.json              # Hindi translations
│   └── kn.json              # Kannada translations
└── scripts/
    └── create-supabase-tables.sql
\`\`\`

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier)

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd nyayasathi-legal-aid
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up Supabase**
   - Create a new Supabase project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key
   - Run the SQL script in `scripts/create-supabase-tables.sql` in your Supabase SQL editor

4. **Environment Variables**
   Create a `.env.local` file in the root directory:
   \`\`\`env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   \`\`\`

5. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎤 Voice Features

The application uses the browser's built-in Web Speech API:

- **Speech Recognition**: Converts voice input to text
- **Speech Synthesis**: Reads responses aloud
- **Language Support**: Configured for Hindi (hi-IN) by default
- **Fallback**: Text input available if voice recognition fails

### Browser Compatibility

Voice features work best in:
- Chrome/Chromium browsers
- Edge
- Safari (limited support)

## 🌐 Multilingual Support

The app supports three languages:
- **English** (en)
- **Hindi** (hi) 
- **Kannada** (kn)

Language switching is available via the language selector in the header. All UI elements, legal flows, and responses are translated.

## 📋 Legal Flows

### Domestic Violence
- Document incidents and gather evidence
- Seek medical help and reports
- File police complaint (FIR)
- Apply for protection order

### Dowry Harassment
- Collect evidence of demands
- Document harassment incidents
- File police complaint under Section 498A
- Seek specialized legal counsel

### Property Disputes
- Gather property documents
- Verify title and ownership
- Attempt mediation
- File civil suit if needed

### Cyberbullying
- Preserve digital evidence
- Block and report harassers
- File cyber crime complaint
- Follow up with authorities

## 📄 PDF Generation

Users can generate legal complaint documents:
- Fill out structured forms
- Preview documents before download
- Download as PDF using html2pdf.js
- Include all necessary legal information

## 🆘 Emergency Features

Quick access to important contacts:
- Police Emergency (100)
- Women Helpline (1091)
- Legal Aid Services (15100)
- Domestic Violence Helpline (181)
- Child Helpline (1098)
- Cyber Crime Helpline (1930)

## 🔒 Privacy & Security

- **Anonymous Usage**: No mandatory user registration
- **Local Storage**: Sensitive data stored locally when possible
- **Supabase RLS**: Row-level security for database access
- **No AI APIs**: Uses local knowledge base, no external AI services

## 🎨 Design Principles

- **Mobile-First**: Optimized for mobile devices
- **Accessibility**: Screen reader friendly, keyboard navigation
- **Soft UI**: Friendly, approachable design with soft colors
- **Voice-First**: Prioritizes voice interaction over text
- **Cultural Sensitivity**: Designed for Indian legal context

## 🔧 Development

### Adding New Languages

1. Create translation file in `locales/[language-code].json`
2. Add language to `components/language-selector.tsx`
3. Update i18n configuration in `lib/i18n.ts`

### Extending Legal Knowledge

1. Update `lib/legal-responses.ts` with new categories
2. Add corresponding translations in locale files
3. Create new legal flow components if needed

### Customizing Voice Settings

Modify voice settings in `components/voice-chat-box.tsx`:
- Change language: Update `recognitionInstance.lang`
- Adjust voice parameters in `speakText` function

## 📱 Mobile Optimization

- Touch-friendly interface
- Optimized for small screens
- Voice input prioritized for ease of use
- Offline-capable legal flows
- Fast loading with code splitting

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built for social impact and legal accessibility
- Designed with input from legal aid organizations
- Inspired by the need for accessible justice in rural India
- Uses open-source technologies to ensure sustainability

## 📞 Support

For technical support or legal guidance:
- Check the emergency contacts section in the app
- Refer to local legal aid organizations
- Contact relevant helplines for immediate assistance

---

**NyayaSathi** - Your Legal Companion | न्यायसाथी - आपका कानूनी साथी | ನ್ಯಾಯಸಾಥಿ - ನಿಮ್ಮ ಕಾನೂನು ಸಹಾಯಕ
