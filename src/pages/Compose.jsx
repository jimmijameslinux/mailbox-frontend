import { useState } from 'react';
import API_URL  from '../global';
import { useNavigate } from 'react-router-dom';

export default function Compose() {
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/messages/compose`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token
      },
      body: JSON.stringify({ to, subject, body })
    });
    const data = await res.json();
    if (data._id) navigate('/');
    else alert('Error');
  }

  return (
    <div className="bg-white shadow-lg rounded-lg p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Compose Message</h2>
      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full border p-3 rounded"
          value={to}
          onChange={e => setTo(e.target.value)}
          placeholder="Recipient Email"
          required
        />

        <input className="w-full border p-3 rounded" value={subject} onChange={e => setSubject(e.target.value)} placeholder="Subject" />
        <textarea className="w-full border p-3 rounded" value={body} onChange={e => setBody(e.target.value)} placeholder="Message body" required />
        <button className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 cursor-pointer">Send</button>
      </form>
    </div>
  )
}
