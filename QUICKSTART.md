# 🚀 Quick Start Commands

## Development Mode

```bash
# Navigate to project
cd skill-gap-analyzer

# Install dependencies (if needed)
npm install

# Start development server
npm run dev
```

The app will be available at: http://localhost:3000

## Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
```

## Useful Commands

```bash
# Check for TypeScript errors
npx tsc --noEmit

# Format code (if prettier is configured)
npm run format

# Run linter (if eslint configured)
npm run lint

# Clear cache and restart
rm -rf .next node_modules
npm install
npm run dev
```

## Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

## Test Features

1. **Home Page**: Navigate to see landing page with SDG goals
2. **Analyze Resume**: 
   - Click "Analyze Resume"
   - Upload any PDF/TXT file
   - Select different roles
   - View analysis results
3. **Resume Builder**:
   - Click "Resume Builder"
   - Fill in personal info
   - Add skills
   - Generate PDF

## Sample Test Data

### For Testing Resume Upload
Create a simple text file with:

```
John Doe
Software Developer

EXPERIENCE:
Developer at Tech Company (2023-2024)
- Built web applications using React and Node.js
- Worked with JavaScript, TypeScript, and Python
- Used Git for version control

EDUCATION:
B.S. Computer Science, 2023

SKILLS:
JavaScript, React, Node.js, Python, Git, Docker
```

### For Testing Resume Builder
Use this sample data:

- Name: Alex Johnson
- Email: alex@example.com
- Phone: +1 234 567 890
- LinkedIn: linkedin.com/in/alexjohnson
- Summary: Recent computer science graduate passionate about software development
- Skills: Add suggested skills from the selected role

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or use different port
PORT=3001 npm run dev
```

### Module Not Found
```bash
npm install
```

### Build Fails
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## Performance Tips

- Use Chrome DevTools to check performance
- Test on mobile devices
- Check Lighthouse score
- Monitor bundle size

## Next Steps

After successful local testing:
1. Push to GitHub
2. Deploy to Vercel
3. Share live URL with judges
4. Prepare demo video as backup

---

Good luck! 🎉
