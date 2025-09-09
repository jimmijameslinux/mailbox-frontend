import React, { useEffect, useState } from 'react';

export default function Inbox(){
  const [msgs,setMsgs] = useState([]);

  useEffect(()=>{
    const token = localStorage.getItem('token');
    fetch('http://localhost:5000/api/messages/inbox',{
      headers:{ Authorization:'Bearer '+token }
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
