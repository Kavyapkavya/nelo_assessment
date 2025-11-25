import React from 'react'
import { format } from 'date-fns'

function PriorityBadge({ p }){
  const cls = p==='high' ? 'bg-red-200 text-red-800' : p==='medium' ? 'bg-yellow-200 text-yellow-800' : 'bg-green-200 text-green-800'
  return <span className={`text-xs px-2 py-1 rounded ${cls}`}>{p}</span>
}

export default function TaskItem({ task, onEdit, onDelete, onToggle }){
  function toggle(){ onToggle({ ...task, completed: !task.completed }) }
  return (
    <div className={`p-4 bg-white rounded-xl shadow-sm flex items-start justify-between transition ${task.completed ? 'opacity-60 ring-1 ring-gray-100' : 'hover:shadow-md'}`}>
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${task.priority==='high'? 'bg-red-100 text-red-700' : task.priority==='medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{task.priority.charAt(0).toUpperCase()}</div>
          <div>
            <h4 className={`font-semibold text-gray-800 ${task.completed? 'line-through text-gray-500':''}`}>{task.title}</h4>
            <div className="text-sm text-gray-600 truncate max-w-xl">{task.description}</div>
            <div className="text-xs text-gray-400 mt-1">Due: {task.dueDate ? format(new Date(task.dueDate), 'yyyy-MM-dd') : '—'}</div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 items-end ml-4">
        <button onClick={toggle} className={`px-3 py-1 rounded ${task.completed? 'bg-gray-100 text-gray-700':'bg-indigo-600 text-white'}`}>{task.completed ? 'Mark Pending' : 'Complete'}</button>
        <div className="flex gap-2">
          <button onClick={onEdit} className="px-3 py-1 border rounded text-sm">Edit</button>
          <button onClick={onDelete} className="px-3 py-1 border rounded text-sm text-red-600">Delete</button>
        </div>
      </div>
    </div>
  )
}
