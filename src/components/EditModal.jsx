import React, { useState } from 'react'

export default function EditModal({ task, onClose, onSave }){
  const [form, setForm] = useState({ ...task })

  function change(e){
    const { name, value } = e.target
    setForm(f=> ({ ...f, [name]: value }))
  }

  function submit(e){
    e.preventDefault()
    onSave(form)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg">
        <h3 className="font-semibold mb-3 text-gray-700">Edit Task</h3>
        <form onSubmit={submit} className="space-y-3">
          <input name="title" value={form.title} onChange={change} className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-indigo-200" />
          <textarea name="description" value={form.description} onChange={change} className="w-full border px-3 py-2 rounded h-24 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-200" />
          <div className="flex gap-2">
            <select name="priority" value={form.priority} onChange={change} className="border px-3 py-2 rounded bg-white">
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <input name="dueDate" type="date" value={form.dueDate} onChange={change} className="border px-3 py-2 rounded bg-white" />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-3 py-1 border rounded">Cancel</button>
            <button className="px-3 py-1 bg-indigo-600 text-white rounded">Save</button>
          </div>
        </form>
      </div>
    </div>
  )
}
