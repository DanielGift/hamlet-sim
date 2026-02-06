# Hamlet: An Interactive Character Study

A browser-based educational game for exploring Shakespeare's *Hamlet* through interactive decision-making and written justification.

## 🎭 Features

- ✅ **Student Experience**: Make choices at critical moments, justify with textual evidence
- ✅ **Teacher Dashboard**: View all student submissions, track progress, export data
- ✅ **Firebase Integration**: Google Sign-In, Firestore database, auto-save
- ✅ **Role-based Access**: Separate student and teacher interfaces
- ✅ **Interpretive Scenarios**: Explore counterfactual moments with character agency
- ✅ **Mobile Responsive**: Works on any device

---

## 🚀 Quick Start - Local Setup

### Prerequisites
- Node.js 18+ and npm installed ([Download here](https://nodejs.org/))
- Firebase account ([Sign up here](https://firebase.google.com/))
- Git installed

### Step 1: Install Dependencies

```bash
# Navigate to project folder
cd hamlet-sim

# Install all dependencies
npm install
```

This will install:
- React 18
- Firebase 10
- React Router 6
- Vite 5
- All dev dependencies

### Step 2: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Name it "Hamlet Sim" (or whatever you prefer)
4. Disable Google Analytics (optional)
5. Click "Create project"

### Step 3: Enable Firebase Authentication

1. In Firebase Console, click "Authentication" in left sidebar
2. Click "Get started"
3. Click "Sign-in method" tab
4. Click "Google" provider
5. Toggle "Enable"
6. Select a support email (your email)
7. Click "Save"

### Step 4: Create Firestore Database

1. In Firebase Console, click "Firestore Database" in left sidebar
2. Click "Create database"
3. Choose "Start in **test mode**" (we'll add security rules later)
4. Select a location (choose closest to your users, e.g., `us-central1`)
5. Click "Enable"

### Step 5: Get Firebase Configuration

1. In Firebase Console, click the gear icon (⚙️) → "Project settings"
2. Scroll down to "Your apps" section
3. Click the web icon (`</>`) to add a web app
4. Register app name: "Hamlet Sim Web"
5. Click "Register app"
6. Copy the `firebaseConfig` object (looks like this):

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "hamlet-sim.firebaseapp.com",
  projectId: "hamlet-sim",
  storageBucket: "hamlet-sim.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

### Step 6: Add Firebase Config to Project

1. Open `src/firebase/config.js` in your code editor
2. Replace the placeholder config with your actual Firebase config:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
}
```

3. Save the file

### Step 7: Deploy Firestore Security Rules

```bash
# Install Firebase CLI globally
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in this project
firebase init

# During initialization, select:
# - Firestore (use spacebar to select, enter to confirm)
# - Use an existing project (select your project from the list)
# - Accept the default firestore.rules file location (just press Enter)
# - When asked "Do you want to overwrite firestore.rules?", type 'N' for No
# - Skip Firestore indexes (just press Enter)

# Deploy the security rules
firebase deploy --only firestore:rules
```

Expected output:
```
✔  firestore: rules file firestore.rules compiled successfully
✔  firestore: released rules firestore.rules to cloud.firestore
```

### Step 8: Set Teacher Role

The system automatically assigns the "teacher" role to anyone with an **@sbs.org** email address.

For `daniel.gift@sbs.org`, just log in and it will automatically be set as a teacher account.

**Manual Method (if needed):**

1. Have the teacher log in once as a student first
2. Go to Firebase Console → Firestore Database
3. Find the `users` collection
4. Find the document with their user ID
5. Edit the document
6. Change `role` field from `"student"` to `"teacher"`
7. Save

### Step 9: Run Locally

```bash
# Start the development server
npm run dev
```

Open your browser to: `http://localhost:5173`

### Step 10: Test the Application

**Test Student Flow:**
1. Click "Sign in with Google"
2. Choose any Google account (will be created as student)
3. Select a class section
4. Complete the first decision
5. Write justification (3-6 sentences)
6. Click Continue
7. Verify "Saved ✓" appears
8. Refresh page - confirm progress is saved

**Test Teacher Flow:**
1. Sign out
2. Sign in with `daniel.gift@sbs.org` (or your @sbs.org email)
3. Verify "Dashboard" link appears in header
4. Click "Dashboard"
5. View student roster
6. Click "View" on a student
7. See their responses
8. Click "Export JSON" or "Export CSV"

---

## 📦 Deploying to GitHub Pages

### Prerequisites
- GitHub account
- Git installed
- Project already working locally

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click "New repository"
3. Name it `hamlet-sim` (or whatever you prefer)
4. Make it Public
5. Don't initialize with README (we already have one)
6. Click "Create repository"

### Step 2: Update Vite Config

Edit `vite.config.js` and change the `base` to match your repo name:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/hamlet-sim/',  // Change this to YOUR repo name
  // ...
})
```

If your repo is named "hamlet-game", use `/hamlet-game/`.

### Step 3: Push Code to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Hamlet Interactive Game"

# Add GitHub remote (replace with YOUR repo URL)
git remote add origin https://github.com/YOUR-USERNAME/hamlet-sim.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Deploy to GitHub Pages

```bash
# Build and deploy
npm run deploy
```

This will:
1. Build the production version
2. Create a `gh-pages` branch
3. Push the built files to that branch

### Step 5: Enable GitHub Pages

1. Go to your GitHub repo
2. Click "Settings" tab
3. Scroll down to "Pages" in left sidebar
4. Under "Source", select:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Click "Save"

Wait 2-3 minutes, then your site will be live at:
```
https://YOUR-USERNAME.github.io/hamlet-sim/
```

### Step 6: Add Domain to Firebase Auth

1. Go to Firebase Console → Authentication → Settings → Authorized domains
2. Click "Add domain"
3. Add: `YOUR-USERNAME.github.io`
4. Click "Add"

Now students can sign in from the deployed site!

### Updating the Deployed Site

Whenever you make changes:
```bash
npm run deploy
```

---

## 🎓 Using the Application

### For Students

1. **Sign In**: Use your school Google account
2. **Select Section**: Choose your class period
3. **Read Scenes**: Each scene provides context from Hamlet
4. **Make Choices**: Select from 3-4 plausible options
5. **Write Justification**: Explain your choice in 3-6 sentences
6. **Continue**: Progress through all 12 decision points
7. **Complete**: Your work is automatically submitted

**Tips:**
- All choices are auto-saved
- You can resume on any device
- Use sentence starters if you need help beginning
- Reference specific quotes or character traits
- Progress indicator shows how far you've come

### For Teachers

1. **Sign In**: Use your @sbs.org Google account
2. **View Dashboard**: Click "Dashboard" in header
3. **Monitor Progress**: See all students and their completion %
4. **Filter Students**: View by All / Completed / In Progress
5. **Search**: Find students by name or email
6. **View Submissions**: Click "View" to see a student's work
7. **Export Data**:
   - CSV: Class summary for gradebook
   - JSON: Individual student's complete responses

**Dashboard Features:**
- Student roster with real-time progress
- Completion status indicators
- Last active timestamps
- Section filtering
- Search by name/email
- Export individual or class data

---

## 📝 Customizing Content

All game content is in `/src/data/` as JSON files. You can edit these to customize the experience:

### Adding Scenes (`scenes.json`)

```json
{
  "id": "scene13",
  "act": "Act VI",
  "title": "Your New Scene",
  "description": "What happens in this scene...",
  "context": "Background information...",
  "visual": "contemplation",
  "isCounterfactual": false,
  "isFinal": false
}
```

**Visual Options:** `ghost`, `contemplation`, `play`, `confrontation`, `duel`, or leave blank for default

### Adding Decisions (`decisions.json`)

```json
{
  "id": "decision13",
  "sceneId": "scene13",
  "characterFocus": "hamlet",
  "prompt": "What should the character do?",
  "isCounterfactual": false,
  "tags": ["theme1", "theme2"],
  "options": [
    {
      "text": "Option 1 text here",
      "nextSceneId": "scene14"
    },
    {
      "text": "Option 2 text here",
      "nextSceneId": "scene14"
    }
  ]
}
```

### Adding Characters (`characters.json`)

```json
{
  "id": "fortinbras",
  "name": "Fortinbras",
  "traits": ["Decisive", "Military-minded", "Honorable"],
  "keyQuote": "Go, bid the soldiers shoot"
}
```

### After Editing Content

```bash
# Rebuild and redeploy
npm run deploy
```

---

## 🔧 Troubleshooting

### "Permission Denied" Errors

**Problem:** Students can't save progress or teachers can't view data.

**Solution:**
1. Check Firestore rules are deployed: `firebase deploy --only firestore:rules`
2. Verify rules in Firebase Console → Firestore → Rules tab
3. Check JavaScript console for specific errors
4. Ensure user is logged in

### Teacher Can't Access Dashboard

**Problem:** Dashboard shows "Access Denied" or redirects to game.

**Solution:**
1. Verify email ends with @sbs.org OR
2. Manually set role in Firestore:
   - Go to Firestore Database
   - Find `users` collection
   - Find teacher's document
   - Change `role` to `"teacher"`
3. Log out and log back in

### Progress Not Saving

**Problem:** Student makes choices but they're not saved.

**Solution:**
1. Check browser console for Firebase errors
2. Verify Firebase config is correct in `src/firebase/config.js`
3. Check internet connection
4. Verify Firestore security rules allow writes
5. Clear browser cache and cookies, try again

### Site Not Loading on GitHub Pages

**Problem:** GitHub Pages shows 404 or blank page.

**Solution:**
1. Verify `base` path in `vite.config.js` matches your repo name
2. Check GitHub Pages settings:
   - Settings → Pages
   - Branch should be `gh-pages`
   - Folder should be `/  (root)`
3. Wait 3-5 minutes after deploying
4. Clear browser cache
5. Check build succeeded: look for `dist` folder locally after `npm run build`

### Firebase Authentication Errors

**Problem:** "This domain is not authorized" error when signing in.

**Solution:**
1. Go to Firebase Console → Authentication → Settings
2. Click "Authorized domains" tab
3. Add your domain:
   - For local: `localhost` (should already be there)
   - For GitHub Pages: `yourusername.github.io`
4. Save and try again

### Build Errors

**Problem:** `npm run build` fails.

**Solution:**
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Check for syntax errors in your code
4. Ensure all imports are correct
5. Check Node.js version: `node --version` (should be 18+)

---

## 📚 Project Structure

```
hamlet-sim/
├── public/              # Static assets
├── src/
│   ├── components/
│   │   ├── Auth/       # Login component
│   │   ├── Game/       # Student game interface
│   │   │   ├── Game.jsx
│   │   │   ├── SceneDisplay.jsx
│   │   │   ├── DecisionPoint.jsx
│   │   │   ├── ProgressIndicator.jsx
│   │   │   └── CharacterReference.jsx
│   │   ├── Teacher/    # Teacher dashboard
│   │   │   ├── TeacherDashboard.jsx
│   │   │   ├── StudentRoster.jsx
│   │   │   └── SubmissionViewer.jsx
│   │   └── Layout/     # Header, navigation
│   │       └── Header.jsx
│   ├── data/           # Game content (easily editable)
│   │   ├── characters.json
│   │   ├── scenes.json
│   │   ├── decisions.json
│   │   └── counterfactuals.json
│   ├── firebase/       # Firebase configuration
│   │   ├── config.js
│   │   └── firestore.js
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── firebase.json       # Firebase configuration
├── firestore.rules     # Security rules
└── README.md           # This file
```

---

## 🔐 Security

### Student Data Protection
- Students can only read/write their own data
- Students cannot see other students' responses
- All writes are validated server-side

### Teacher Access Control
- Only accounts with `role: "teacher"` can access dashboard
- Automatic assignment for @sbs.org emails
- All access controlled by Firestore security rules

### Best Practices
- Never commit `firebase.json` with sensitive data
- Keep Firebase config secure (it's okay in public repos for web apps)
- Monitor Firebase usage in Firebase Console
- Set up billing alerts in Firebase

---

## 📊 Data Structure

### Firestore Collections

**users/** - User profiles
```json
{
  "displayName": "John Smith",
  "email": "john.smith@school.org",
  "role": "student",
  "section": "Period 3",
  "createdAt": "2024-01-15T10:30:00Z",
  "lastLoginAt": "2024-02-05T14:20:00Z"
}
```

**progress/** - Student progress
```json
{
  "currentSceneId": "scene5",
  "responses": {
    "decision1": {
      "choiceIndex": 2,
      "choiceText": "...",
      "justification": "...",
      "timestamp": "2024-02-05T14:25:00Z"
    }
  },
  "completedAt": null,
  "updatedAt": "2024-02-05T14:25:00Z"
}
```

**submissions/** - Completed submissions
```json
{
  "userId": "abc123",
  "responses": { /* all responses */ },
  "completedAt": "2024-02-05T15:00:00Z",
  "submittedAt": "2024-02-05T15:00:00Z"
}
```

---

## 🎯 Learning Objectives

This application helps students:

1. **Analyze Character Motivation**: Understand why characters make certain choices
2. **Support Arguments**: Practice using textual evidence to justify interpretations
3. **Explore Perspectives**: Consider multiple valid readings of the text
4. **Engage with Themes**: Grapple with revenge, mortality, madness, justice
5. **Write Analytically**: Develop skills in literary argumentation

---

## 📄 License

This project is for educational use. Shakespeare's works are in the public domain.

---

## 🆘 Support

If you encounter issues:

1. Check the Troubleshooting section above
2. Check browser console for errors (F12)
3. Verify Firebase setup is complete
4. Test with a different browser
5. Clear cache and cookies

For Firebase-specific issues:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firebase Auth Troubleshooting](https://firebase.google.com/docs/auth/web/start)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/get-started)

---

## ✨ Credits

Built for educational purposes to enhance literature study through interactive engagement.

Technology Stack:
- React 18
- Firebase (Auth + Firestore)
- Vite
- React Router
- Tailwind CSS

---

**Happy Teaching and Learning! 🎭📚**
