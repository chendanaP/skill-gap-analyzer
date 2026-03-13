# 🎯 Graduate Resume Skill Gap Analyzer

An AI-powered web application that helps graduates identify skill gaps in their resumes compared to industry requirements and generates optimized resumes for specific job roles.

## 🌟 Features

### 1. **Smart Resume Analysis**
- Upload your resume (PDF, DOC, DOCX, TXT)
- AI-powered skill extraction and analysis
- Compare against multiple job roles

### 2. **Role-Specific Insights**
Choose from 6+ job roles:
- 💻 Software Developer
- 📊 Data Scientist
- 🤖 Machine Learning Engineer
- 🎨 Frontend Developer
- ⚙️ Backend Developer
- 🚀 DevOps Engineer

### 3. **Detailed Feedback**
Get comprehensive analysis including:
- ✅ **Matched Skills** - Skills you already have
- ⚠️ **Skills to Develop** - Missing critical competencies
- 🎯 **Terms to Highlight** - Keywords to emphasize in your resume
- 📊 **Match Percentage** - Overall compatibility score

### 4. **Resume Builder**
- Create tailored resumes for specific roles
- Auto-suggest relevant skills
- Professional templates
- Export as polished PDF

## 🎯 Mapped to UN Sustainable Development Goals

- **SDG 4: Quality Education** 📚 - Promoting lifelong learning opportunities
- **SDG 8: Decent Work & Economic Growth** 💼 - Supporting productive employment
- **SDG 9: Industry, Innovation & Infrastructure** 🏗️ - Fostering innovation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd skill-gap-analyzer
```

2. Install dependencies (already done):
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 How to Use

### Analyze Your Resume

1. Click on "Analyze Resume" in the navigation
2. Upload your resume file (drag & drop or browse)
3. Select a job role you're interested in
4. View detailed skill gap analysis
5. Check matched skills, missing skills, and terms to highlight

### Build Optimized Resume

1. Click on "Resume Builder" in the navigation
2. Select your target job role
3. Fill in your personal information
4. Add your professional summary
5. Select relevant skills (auto-suggested based on role)
6. Preview your resume in real-time
7. Download as PDF

## 🛠️ Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **PDF Generation**: jsPDF
- **UI Components**: Custom built with modern design principles

## 🎨 Design Features

- Beautiful gradient backgrounds
- Smooth animations and transitions
- Glassmorphism effects
- Responsive design for all devices
- Custom scrollbar styling
- Interactive hover states
- Real-time feedback

## 📁 Project Structure

```
skill-gap-analyzer/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main application page
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   └── BuilderSection.tsx # Resume builder component
│   ├── types/
│   │   └── index.ts          # Type definitions
│   └── utils/
│       └── resumeAnalyzer.ts  # Analysis logic
├── public/                    # Static assets
└── package.json
```

## 🔮 Future Enhancements

- Advanced PDF text extraction using pdfjs-dist
- Multiple resume template options
- Cover letter generation
- Job description comparison
- Skill development resources
- Progress tracking over time
- User accounts and resume history

## 💡 Tips for Best Results

1. **Upload a clear resume** - Ensure your resume is in a readable format
2. **Be specific** - The more details you provide, the better the analysis
3. **Try multiple roles** - Compare your skills across different positions
4. **Highlight keywords** - Use the suggested terms in your actual resume
5. **Continuous improvement** - Regularly update and re-analyze

## 🤝 Contributing

This project was created for a hackathon. Feel free to enhance it with additional features!

## 📄 License

Open source project for educational purposes.

## 👨‍💻 Author

Created for Hackathon - Graduate Resume Skill Gap Analyzer

---

**Built with ❤️ for bridging the skill gap and promoting quality education for all!**
