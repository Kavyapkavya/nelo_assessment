import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveSession } from '../utils/storage'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  function handleSubmit(e){
    e.preventDefault()
    if(!email || !password){
      setErr('Email and password are required')
      return
    }
    const user = { email }
    saveSession(user)
    nav('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">Sign in</h2>
        {err && <div className="text-sm text-red-600 mb-2">{err}</div>}
        <label className="block mb-2">
          <div className="text-sm mb-1">Email</div>
          <input value={email} onChange={e=>setEmail(e.target.value)} className="w-full border px-3 py-2 rounded" placeholder="you@example.com" />
        </label>
        <label className="block mb-4">
          <div className="text-sm mb-1">Password</div>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full border px-3 py-2 rounded" placeholder="password" />
        </label>
        <button className="w-full bg-blue-600 text-white py-2 rounded">Sign in</button>
      </form>
    </div>
  )
}
