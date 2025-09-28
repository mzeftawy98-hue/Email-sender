# Git Setup Instructions

Since Git is not currently installed on your system, please follow these steps to set up the repository:

## 1. Install Git

Download and install Git from: https://git-scm.com/download/win

## 2. Initialize Repository

After installing Git, run these commands in your project directory:

```bash
# Initialize Git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Email sender form with EmailJS integration"

# Set up GitHub repository (replace YOUR_USERNAME and YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 3. Create GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click "New repository"
3. Name it something like "email-sender" or "email-form"
4. Make it public or private as desired
5. Don't initialize with README (since we already have one)
6. Copy the repository URL and use it in the remote add command above

## 4. Alternative: Use GitHub Desktop

If you prefer a GUI:
1. Download GitHub Desktop from: https://desktop.github.com/
2. Open GitHub Desktop
3. Click "Add an Existing Repository from your Hard Drive"
4. Select your project folder
5. Publish to GitHub

## Project Files Created

Your email sender project now includes:

- `index.html` - Main HTML file with responsive email form
- `styles.css` - Modern CSS styling with gradients and animations
- `script.js` - JavaScript with EmailJS integration and form validation
- `README.md` - Complete setup and usage instructions
- `setup-git.md` - This file with Git setup instructions

## Next Steps

1. Install Git
2. Follow the setup instructions above
3. Configure EmailJS credentials in `script.js`
4. Test your email form!

The form is ready to use once you configure your EmailJS credentials.
