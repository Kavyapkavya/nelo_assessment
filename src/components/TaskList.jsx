import React, { useState } from 'react'
import TaskItem from './TaskItem'
import EditModal from './EditModal'
import ConfirmDialog from './ConfirmDialog'

export default function TaskList({ tasks, onUpdate, onDelete }){
  const [editing, setEditing] = useState(null)
  const [confirm, setConfirm] = useState(null)

  function openEdit(task){ setEditing(task) }
  function closeEdit(){ setEditing(null) }
  function openConfirm(task){ setConfirm(task) }
  function closeConfirm(){ setConfirm(null) }

  return (
    <div>
      {tasks.length===0 && <div className="p-4 bg-white rounded shadow text-gray-600">No tasks match.</div>}
      <div className="space-y-3">
        {tasks.map(t=> (
          <TaskItem key={t.id} task={t} onEdit={()=>openEdit(t)} onDelete={()=>openConfirm(t)} onToggle={(updated)=>onUpdate(updated)} />
        ))}
      </div>

      {editing && <EditModal task={editing} onClose={closeEdit} onSave={(u)=>{ onUpdate(u); closeEdit() }} />}
      {confirm && <ConfirmDialog title="Delete task" message={`Delete \"${confirm.title}\"?`} onCancel={closeConfirm} onConfirm={()=>{ onDelete(confirm.id); closeConfirm() }} />}
    </div>
  )
}
