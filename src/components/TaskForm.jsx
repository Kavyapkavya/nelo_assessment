import React, { useState } from 'react'

const empty = { title: '', description: '', priority: 'medium', dueDate: '' }

export default function TaskForm({ onAdd }){
  const [form, setForm] = useState(empty)
  const [err, setErr] = useState('')

  function handleChange(e){
    const { name, value } = e.target
    setForm(f=> ({ ...f, [name]: value }))
  }

  function handleSubmit(e){
    e.preventDefault()
    if(!form.title) return setErr('Title is required')
    if(!form.dueDate) return setErr('Due date is required')
    setErr('')
    onAdd({ ...form, completed: false })
    setForm(empty)
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="font-semibold mb-3 text-gray-700">Add Task</h3>
      {err && <div className="text-sm text-red-600 mb-2">{err}</div>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-200" />
        <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="w-full border px-3 py-2 rounded h-24 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-200" />
        <div className="flex gap-2">
          <select name="priority" value={form.priority} onChange={handleChange} className="border px-3 py-2 rounded bg-white">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} className="border px-3 py-2 rounded bg-white" />
        </div>
        <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded">Add Task</button>
      </form>
    </div>
  )
}
