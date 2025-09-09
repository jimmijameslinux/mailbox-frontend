import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import API_URL  from '../global';

export default function Inbox(){
  const [msgs,setMsgs] = useState([]);
  const navigate = useNavigate();
  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(!token) {
      navigate('/login');
      return;
    }
    fetch(`${API_URL}/messages/inbox`, {
      headers: { Authorization: 'Bearer ' + token }
    })
    .then(res=>res.json())
    .then(setMsgs);
  },[]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Inbox</h2>
      <div className="space-y-4">
        {msgs && msgs.map(m => (
          <div key={m._id} className="p-4 border rounded shadow-sm bg-gray-50">
            <div className="font-semibold">{m.subject}</div>
            <div className="text-sm text-gray-600">From: {m.from?.name}</div>
            <p className="mt-2">{m.body}</p>
          </div>
        ))}
        {msgs.length === 0 && <div>No messages</div>}
      </div>
    </div>
  )
}
