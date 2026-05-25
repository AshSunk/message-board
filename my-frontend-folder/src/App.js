import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editMessageText, setEditMessageText] = useState("");
  // Fetches messages from our Express Backend
  const fetchMessages = async () => {
    try {
      const response = await axios.get('http://localhost:5000/messages');
      setMessages(response.data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  // Runs automatically when the page loads
  useEffect(() => {
    fetchMessages();
  }, []);

  // Handles submitting the form
  const handleSubmit = async (e) => {
    e.preventDefault(); 
    try {
      await axios.post('http://localhost:5000/messages', {
        username: username,
        message: newMessage
      });
      setNewMessage(""); // Clears the text box
      fetchMessages();   // Refreshes the message board
    } catch (error) {
      console.error("Error posting message:", error);
    }
  };

  // Handles clicking the delete button
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/messages/${id}`);
      fetchMessages(); // Refreshes the message board
    } catch (error) {
      console.error("Error deleting message:", error);
    }
  };

  // Handles saving an edited message
  const handleUpdate = async (id) => {
    try {
      await axios.put(`http://localhost:5000/messages/${id}`, {
        message: editMessageText
      });
      setEditingId(null); // Closes the edit box
      fetchMessages();    // Refreshes the board
    } catch (error) {
      console.error("Error updating message:", error);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif", maxWidth: "600px", margin: "auto" }}>
      <h1>Message Board</h1>

      {/* SUBMISSION FORM */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "30px" }}>
        <input
          type="text"
          placeholder="Your Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{ padding: "10px" }}
        />
        <textarea
          placeholder="What's on your mind?"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          required
          style={{ padding: "10px", minHeight: "80px" }}
        />
        <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>Post Message</button>
      </form>

      {/* MESSAGE FEED */}
      <div>
        {messages.map((msg) => (
          <div key={msg.id} style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "10px", borderRadius: "5px" }}>
            <h3 style={{ margin: "0 0 10px 0" }}>{msg.username}</h3>
            
            {/* If this message is being edited, show an input box. Otherwise, show the text. */}
            {editingId === msg.id ? (
              <div style={{ marginBottom: "15px" }}>
                <input 
                  value={editMessageText} 
                  onChange={(e) => setEditMessageText(e.target.value)} 
                  style={{ padding: "5px", width: "100%", marginBottom: "5px" }}
                />
                <button onClick={() => handleUpdate(msg.id)} style={{ color: "green", marginRight: "10px", cursor: "pointer" }}>Save</button>
                <button onClick={() => setEditingId(null)} style={{ cursor: "pointer" }}>Cancel</button>
              </div>
            ) : (
              <p style={{ margin: "0 0 15px 0" }}>{msg.message}</p>
            )}

            {/* Action Buttons */}
            {editingId !== msg.id && (
              <div>
                <button onClick={() => { setEditingId(msg.id); setEditMessageText(msg.message); }} style={{ color: "blue", marginRight: "10px", cursor: "pointer" }}>Edit</button>
                <button onClick={() => handleDelete(msg.id)} style={{ color: "red", cursor: "pointer" }}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;