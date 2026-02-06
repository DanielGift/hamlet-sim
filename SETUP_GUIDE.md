# Local Setup Guide - Start Here! 🚀

Follow these steps **in order** to get Hamlet Sim running on your computer.

## ⏱️ Estimated Time: 15-20 minutes

---

## Step 1: Check Prerequisites (2 minutes)

Make sure you have these installed:

### ✅ Node.js & npm
```bash
node --version
# Should show v18.0.0 or higher

npm --version
# Should show 8.0.0 or higher
```

**Don't have Node.js?** Download from: https://nodejs.org/
- Choose the LTS (Long Term Support) version
- Run the installer
- Restart your terminal/command prompt after installing

### ✅ Git
```bash
git --version
# Should show git version 2.x.x
```

**Don't have Git?** Download from: https://git-scm.com/

---

## Step 2: Extract and Install (3 minutes)

### Extract the ZIP
1. Extract `hamlet-sim-complete.zip` to a location you'll remember
2. For example: `C:\Projects\hamlet-sim` (Windows) or `~/Projects/hamlet-sim` (Mac/Linux)

### Open Terminal in Project Folder

**Windows:**
- Right-click the `hamlet-sim` folder
- Choose "Open in Terminal" or "Open PowerShell window here"

**Mac:**
- Right-click the `hamlet-sim` folder
- Choose "New Terminal at Folder"

**Linux:**
- Navigate to folder in terminal: `cd /path/to/hamlet-sim`

### Install Dependencies
```bash
npm install
```

This will take 2-3 minutes and install all required packages.

You should see output like:
```
added 234 packages in 2m
```

---

## Step 3: Create Firebase Project (5 minutes)

### 3.1 Create Project
1. Go to: https://console.firebase.google.com/
2. Click "Add project"
3. Enter name: **Hamlet Sim** (or whatever you want)
4. Click "Continue"
5. **Disable** Google Analytics (toggle OFF) - not needed for this project
6. Click "Create project"
7. Wait for creation (~30 seconds)
8. Click "Continue"

### 3.2 Enable Authentication
1. In left sidebar, click **"Authentication"**
2. Click **"Get started"** button
3. Click **"Sign-in method"** tab
4. Click **"Google"** in the providers list
5. Toggle **"Enable"** switch to ON
6. Select a **Support email** (choose your email from dropdown)
7. Click **"Save"**

### 3.3 Create Firestore Database
1. In left sidebar, click **"Firestore Database"**
2. Click **"Create database"** button
3. Choose **"Start in test mode"** (select this radio button)
4. Click **"Next"**
5. Select a location closest to you:
   - US: Choose **us-central1**
   - Europe: Choose **europe-west1**
   - Asia: Choose **asia-southeast1**
6. Click **"Enable"**
7. Wait for database creation (~1 minute)

---

## Step 4: Get Firebase Configuration (2 minutes)

### 4.1 Get Your Config
1. Click the **gear icon** (⚙️) in left sidebar
2. Click **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click the **web icon** (`</>`) to add a web app
5. Enter nickname: **Hamlet Sim Web**
6. **DO NOT** check "Firebase Hosting" checkbox
7. Click **"Register app"**

### 4.2 Copy Configuration
You'll see code that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

**Copy this entire object** (just the part inside the curly braces).

---

## Step 5: Add Config to Your Project (2 minutes)

### 5.1 Open the Config File
In your code editor (VS Code, Sublime, Notepad++, etc.):
1. Open file: `src/firebase/config.js`

### 5.2 Replace the Placeholder
Find this section:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
}
```

Replace it with YOUR config that you copied in Step 4.2.

### 5.3 Save the File
Press `Ctrl+S` (Windows/Linux) or `Cmd+S` (Mac)

---

## Step 6: Deploy Security Rules (3 minutes)

### 6.1 Install Firebase CLI
In your terminal (in the project folder):
```bash
npm install -g firebase-tools
```

This installs the Firebase command-line tools globally.

### 6.2 Login to Firebase
```bash
firebase login
```

This will:
1. Open your web browser
2. Ask you to sign in to Google
3. Ask for permissions
4. Click "Allow"
5. You'll see "Success!" in your browser
6. Return to terminal

### 6.3 Initialize Firebase
```bash
firebase init
```

**Answer the prompts:**

```
? Which Firebase features do you want to set up?
→ Use arrow keys to move, spacebar to select
→ Select: Firestore (use spacebar)
→ Press Enter

? Please select an option:
→ Use an existing project
→ Press Enter

? Select a default Firebase project:
→ Select your project (use arrow keys)
→ Press Enter

? What file should be used for Firestore Rules?
→ Just press Enter (accepts default: firestore.rules)

? File firestore.rules already exists. Do you want to overwrite it?
→ Type: N (for No)
→ Press Enter

? What file should be used for Firestore indexes?
→ Just press Enter (accepts default)

? File firestore.indexes.json already exists. Do you want to overwrite it?
→ Type: N (for No)
→ Press Enter
```

### 6.4 Deploy the Rules
```bash
firebase deploy --only firestore:rules
```

You should see:
```
✔ Deploy complete!
```

---

## Step 7: Start the Development Server (1 minute)

In your terminal:
```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

---

## Step 8: Open in Browser and Test (3 minutes)

### 8.1 Open the App
Open your web browser and go to:
```
http://localhost:5173/hamlet-sim/
```

You should see the login page with "Hamlet: An Interactive Character Study"

### 8.2 Test Student Login
1. Click **"Sign in with Google"**
2. Choose any Google account
3. You should be redirected to class section selection
4. Select **"Period 1"** (or any period)
5. You should see the first scene: "The Ghost's Revelation"

### 8.3 Test a Decision
1. Read the scene description
2. Select a choice (any of the 4 options)
3. Write justification:
   - Click "Show Sentence Starters" if you want help
   - Write at least 3 sentences (100+ characters)
   - Example: "This choice reflects Hamlet's philosophical nature. Based on the text, we see that Hamlet tends to think carefully before acting. The evidence suggests that verification is consistent with his character as shown in his famous 'To be or not to be' soliloquy."
4. Click **"Continue →"**
5. You should see "Saved ✓" indicator
6. The next scene should load

### 8.4 Test Progress Saving
1. Refresh the page (F5 or Cmd+R)
2. You should still be on the same scene
3. Progress should be saved!

---

## Step 9: Set Up Teacher Account (2 minutes)

### 9.1 Automatic Method (if using @sbs.org email)
1. Sign out (click "Sign Out" button)
2. Click "Sign in with Google"
3. Sign in with `daniel.gift@sbs.org` (or any @sbs.org email)
4. You should automatically see "Teacher" role
5. You should see a "Dashboard" link in the header

### 9.2 Manual Method (if NOT using @sbs.org email)

**First, get the user ID:**
1. Log in with the account you want to make a teacher
2. Go to Firebase Console: https://console.firebase.google.com/
3. Select your project
4. Click "Firestore Database" in sidebar
5. Click the `users` collection
6. Find your user document (look for your email)
7. Note the document ID (it's a long string like `dS8fG3jK9L...`)

**Then, set the role:**
1. Click on your user document
2. Find the `role` field
3. Click the pencil icon to edit
4. Change from `student` to `teacher`
5. Click "Update"

**Finally, test:**
1. Go back to your app
2. Refresh the page
3. You should now see "Dashboard" link

---

## Step 10: Test Teacher Dashboard (2 minutes)

### 10.1 View Dashboard
1. Make sure you're logged in as a teacher
2. Click **"Dashboard"** in the header
3. You should see a student roster

### 10.2 View a Student Submission
1. You should see at least one student (yourself if you tested as student earlier)
2. Click **"View"** button next to a student
3. You should see their responses and justifications

### 10.3 Export Data
1. On the roster page, click **"Export CSV"**
2. A file should download
3. On a student detail page, click **"Export JSON"**
4. Another file should download

---

## ✅ Success! You're Done!

Your Hamlet Sim is now running locally!

### What to do next:

**Continue Development:**
```bash
# The app is still running from Step 7
# Make changes to code and they'll hot-reload
# Press Ctrl+C in terminal to stop the server
```

**Deploy to GitHub Pages:**
- See main README.md section: "Deploying to GitHub Pages"

**Customize Content:**
- Edit files in `src/data/` folder
- See main README.md section: "Customizing Content"

---

## 🆘 Troubleshooting

### "Module not found" errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Can't access localhost
- Make sure you're using: `http://localhost:5173/hamlet-sim/`
- Note the `/hamlet-sim/` at the end!

### Firebase errors
- Double-check your config in `src/firebase/config.js`
- Make sure you deployed rules: `firebase deploy --only firestore:rules`

### Login doesn't work
- Check Firebase Console → Authentication → Sign-in method
- Make sure Google provider is enabled
- Make sure `localhost` is in authorized domains

### Still stuck?
1. Check browser console (F12) for errors
2. Check terminal for error messages
3. Re-read the step you're on carefully
4. Try the troubleshooting section in main README.md

---

## 📝 Quick Reference Commands

```bash
# Start development server
npm run dev

# Stop server
# Press Ctrl+C in terminal

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy

# Deploy Firebase rules
firebase deploy --only firestore:rules

# View Firebase project in console
firebase open
```

---

**You're all set! Have fun exploring Hamlet! 🎭**
