import { useState } from 'react';
import API_URL from '../global';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const navigate = useNavigate();

  async function submit(e){
    e.preventDefault();
    const res = await fetch(`${API_URL}/auth/register`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ name,email,password })
    });
    const data = await res.json();
    if(data.token){
      localStorage.setItem('token', data.token);
      localStorage.setItem('name', name);
      navigate('/login');
    }else alert('Error');
  }

  return (
    <div className="bg-white shadow-lg rounded-lg p-8 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
      <form onSubmit={submit} className="space-y-4">
        <input className="w-full border p-3 rounded" required value={name} onChange={e=>setName(e.target.value)} placeholder="Name"/>
        <input className="w-full border p-3 rounded" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email"/>
        <input className="w-full border p-3 rounded" type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Password"/>
        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 cursor-pointer">Register</button>
      </form>
    </div>
  );
}
