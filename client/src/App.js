import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  // --- 1. State Management ---
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [module, setModule] = useState('1');
  const [link, setLink] = useState('');
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState(''); // 🔍 Added Search State

  // --- 2. Data Fetching (GET) ---
  const fetchNotes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/notes');
      setNotes(response.data);
    } catch (err) {
      console.error("Error fetching notes:", err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // --- 3. Form Submission (POST) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/notes', { 
        title, 
        subject, 
        module: Number(module), 
        link 
      });
      alert("✅ Note saved to MongoDB!");
      setTitle(''); setSubject(''); setLink('');
      fetchNotes();
    } catch (err) {
      console.error("Connection Error:", err);
      alert(`❌ Error: ${err.response ? err.response.status : "Network Error"}`);
    }
  };

  // --- 4. Delete Function (DELETE) ---
  const deleteNote = async (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await axios.delete(`http://localhost:5000/api/notes/${id}`);
        fetchNotes(); // Refresh list after deletion
      } catch (err) {
        console.error("Delete Error:", err);
        alert("❌ Failed to delete note");
      }
    }
  };

  // --- 5. UI Layout ---
  return (
    <div className="min-h-screen bg-slate-50 p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-blue-900">A Data-Driven Academic Resource Hub.</h1>
          <p className="text-slate-500 mt-2 italic text-lg">Centralized Resource Portal</p>
        </header>

        {/* Search Bar Section */}
        <div className="mb-10">
          <input 
            type="text" 
            placeholder="🔍 Search for notes (e.g. 'Agile', 'USP', 'Module 1')..." 
            className="w-full p-4 rounded-xl border shadow-sm outline-none focus:ring-2 focus:ring-blue-400 text-lg"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Input Form Card */}
        <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-200 mb-12">
          <h2 className="text-xl font-semibold mb-6 text-slate-800">Add New Study Material</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" placeholder="Title (e.g. Unit 1 Introduction)" 
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={title} onChange={(e) => setTitle(e.target.value)} required 
              />
              <input 
                type="text" placeholder="Subject (e.g. FSD or BCT)" 
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={subject} onChange={(e) => setSubject(e.target.value)} required 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select 
                className="p-3 border rounded-lg bg-white"
                value={module} onChange={(e) => setModule(e.target.value)}
              >
                {[1, 2, 3, 4, 5].map(m => <option key={m} value={m}>Module {m}</option>)}
              </select>
              <input 
                type="text" placeholder="Drive or YouTube Link" 
                className="p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={link} onChange={(e) => setLink(e.target.value)} required 
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md">
              Save to Study Hub
            </button>
          </form>
        </div>

        {/* Module Display Grid */}
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Subject Repository</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5].map((m) => (
            <div key={m} className="bg-white p-5 rounded-xl border-t-4 border-blue-600 shadow-sm min-h-[200px]">
              <h3 className="text-xl font-bold text-blue-900 mb-4 border-b pb-2">Module {m}</h3>
              <div className="space-y-3">
                {/* 🔍 Filtered mapping logic for Search and Modules */}
                {notes
                  .filter(note => 
                    note.module === m && 
                    (note.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                     note.subject.toLowerCase().includes(searchTerm.toLowerCase()))
                  ).length > 0 ? (
                  notes
                    .filter(note => note.module === m && (note.title.toLowerCase().includes(searchTerm.toLowerCase()) || note.subject.toLowerCase().includes(searchTerm.toLowerCase())))
                    .map(note => (
                      <div key={note._id} className="p-3 bg-slate-50 rounded border border-slate-200 group">
                        <p className="font-semibold text-slate-800 text-sm">{note.title}</p>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold uppercase">{note.subject}</span>
                          <div className="flex gap-3">
                            <a href={note.link} target="_blank" rel="noreferrer" className="text-blue-500 text-xs font-medium hover:underline">
                              Open ↗
                            </a>
                            <button 
                              onClick={() => deleteNote(note._id)} 
                              className="text-red-400 text-xs font-medium hover:text-red-600 transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                ) : (
                  <p className="text-slate-400 text-xs italic text-center py-4">No matching materials.</p>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;