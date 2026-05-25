const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Loads your .env file
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, addDoc, doc, deleteDoc, updateDoc } = require('firebase/firestore');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY, // Leave this exactly as is! It pulls from .env
  authDomain: "message-board-e51f5.firebaseapp.com",
  projectId: "message-board-e51f5",
  storageBucket: "message-board-e51f5.firebasestorage.app",
  messagingSenderId: "67110587761",
  appId: "1:67110587761:web:6a0c9c9f4eb389ed8a3ad0"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

// --- API ROUTES ---

// GET: Fetch all messages from Firestore
app.get('/messages', async (req, res) => {
  try {
    const querySnapshot = await getDocs(collection(db, "messages"));
    const messages = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});

// POST: Save a new message to Firestore
app.post('/messages', async (req, res) => {
  try {
    const { username, message } = req.body;
    const docRef = await addDoc(collection(db, "messages"), {
      username: username,
      message: message,
    });
    res.status(201).json({ id: docRef.id, message: "Post created!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to create message" });
  }
});

// DELETE: Remove a specific message
app.delete('/messages/:id', async (req, res) => {
  try {
    await deleteDoc(doc(db, "messages", req.params.id));
    res.status(200).json({ message: "Post deleted!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete message" });
  }
});

// PUT: Update a message
app.put('/messages/:id', async (req, res) => {
  try {
    const { message } = req.body;
    await updateDoc(doc(db, "messages", req.params.id), { message: message });
    res.status(200).json({ message: "Post updated!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to update message" });
  }
});

// Start the Server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});