import { 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  query, 
  getDocs,
  where,
  orderBy,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore'
import { db } from './config'

// User Profile Management
export async function getUserProfile(uid) {
  const docRef = doc(db, 'users', uid)
  const docSnap = await getDoc(docRef)
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null
}

export async function createUserProfile(uid, userData) {
  const profile = {
    displayName: userData.displayName || '',
    email: userData.email || '',
    photoURL: userData.photoURL || '',
    role: 'student', // Default role
    section: userData.section || null,
    createdAt: serverTimestamp(),
    lastLoginAt: serverTimestamp()
  }
  
  // Check if user should be teacher
const email = userData.email.toLowerCase()
const teacherEmails = [
  'daniel.gift@sbs.org',
'stan.winston@sbs.org'
  // Add more teacher emails here as needed
]
if (teacherEmails.includes(email)) {
  profile.role = 'teacher'
}

  
  await setDoc(doc(db, 'users', uid), profile)
  return profile
}

export async function updateLastLogin(uid) {
  await updateDoc(doc(db, 'users', uid), {
    lastLoginAt: serverTimestamp()
  })
}

export async function updateUserSection(uid, section) {
  await updateDoc(doc(db, 'users', uid), { section })
}

// Progress Management
export async function getProgress(uid) {
  const docRef = doc(db, 'progress', uid)
  const docSnap = await getDoc(docRef)
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null
}

export async function saveProgress(uid, progressData) {
  const docRef = doc(db, 'progress', uid)
  await setDoc(docRef, {
    ...progressData,
    updatedAt: serverTimestamp()
  }, { merge: true })
}

export async function saveResponse(uid, decisionId, response) {
  const docRef = doc(db, 'progress', uid)
  const currentProgress = await getProgress(uid)
  
  const responses = currentProgress?.responses || {}
  responses[decisionId] = {
    ...response,
    timestamp: serverTimestamp()
  }
  
  await setDoc(docRef, {
    responses,
    currentSceneId: response.nextSceneId || currentProgress?.currentSceneId,
    updatedAt: serverTimestamp()
  }, { merge: true })
}

export async function completeGame(uid) {
  const progressRef = doc(db, 'progress', uid)
  const progress = await getProgress(uid)
  
  // Mark progress as complete
  await updateDoc(progressRef, {
    completedAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  })
  
  // Create submission snapshot
  const submissionRef = doc(db, 'submissions', uid)
  await setDoc(submissionRef, {
    userId: uid,
    responses: progress.responses || {},
    completedAt: serverTimestamp(),
    submittedAt: serverTimestamp()
  })
}

// Teacher Dashboard Queries
export async function getAllUsers() {
  const usersRef = collection(db, 'users')
  const q = query(usersRef, orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(q)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

export async function getAllProgress() {
  const progressRef = collection(db, 'progress')
  const snapshot = await getDocs(progressRef)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

export async function getAllSubmissions() {
  const submissionsRef = collection(db, 'submissions')
  const snapshot = await getDocs(submissionsRef)
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
}

export async function getStudentSubmission(uid) {
  const docRef = doc(db, 'submissions', uid)
  const docSnap = await getDoc(docRef)
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null
}
