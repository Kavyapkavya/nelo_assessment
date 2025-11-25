import React, { useEffect, useMemo, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearSession, loadTasks, saveTasks, getSession } from '../utils/storage'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import useDebounce from '../hooks/useDebounce'
import { checkPendingAndNotify } from '../utils/mockMailer'

export default function Dashboard(){
  const nav = useNavigate()
  const session = getSession()
  const [tasks, setTasks] = useState(()=> loadTasks())
  const [filter, setFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('any')
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 300)
  const mailerRef = useRef(null)

  useEffect(()=> saveTasks(tasks), [tasks])

  function handleLogout(){
    clearSession()
    nav('/login')
  }

  function addTask(t){
    setTasks(prev => [{ ...t, id: Date.now().toString() }, ...prev])
  }
  function updateTask(updated){
    setTasks(prev => prev.map(p=> p.id===updated.id ? updated : p))
  }
  function deleteTask(id){
    setTasks(prev => prev.filter(p=> p.id!==id))
  }

  useEffect(()=>{
    // start mock cron every 20 minutes
    mailerRef.current = setInterval(()=>{
      checkPendingAndNotify(loadTasks())
    }, 20*60*1000)
    return ()=> clearInterval(mailerRef.current)
  }, [])

  const filtered = useMemo(()=>{
    const q = debouncedQuery.trim().toLowerCase()
    return tasks.filter(t=>{
      if(filter === 'completed' && !t.completed) return false
      if(filter === 'pending' && t.completed) return false
      if(priorityFilter !== 'any' && t.priority !== priorityFilter) return false
      if(!q) return true
      // elastic-style: partial substring match on title/description
      return (t.title||'').toLowerCase().includes(q) || (t.description||'').toLowerCase().includes(q)
    })
  }, [tasks, filter, priorityFilter, debouncedQuery])

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg brand-gradient flex items-center justify-center text-white shadow-md">TM</div>
            <div>
              <h1 className="text-2xl font-bold">Task Manager</h1>
              <div className="text-sm text-gray-500">Organize your day — focus on what matters</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-gray-600">{session?.email}</div>
            <button onClick={handleLogout} className="text-sm px-3 py-1 border rounded hover:bg-gray-100">Logout</button>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="md:col-span-1">
            <TaskForm onAdd={addTask} />
          </div>
          <div className="md:col-span-2">
            <div className="mb-3 flex gap-2 items-center">
              <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tasks..." className="flex-1 border px-3 py-2 rounded" />
              <button onClick={()=>checkPendingAndNotify(tasks)} className="px-3 py-2 bg-yellow-400 rounded">Run Mailer</button>
            </div>
            <div className="mb-3 flex flex-wrap gap-2 items-center">
              <div className="flex gap-1">
                <button onClick={()=>setFilter('all')} className={`px-3 py-1 rounded ${filter==='all'?'bg-blue-600 text-white':'border'}`}>All</button>
                <button onClick={()=>setFilter('completed')} className={`px-3 py-1 rounded ${filter==='completed'?'bg-blue-600 text-white':'border'}`}>Completed</button>
                <button onClick={()=>setFilter('pending')} className={`px-3 py-1 rounded ${filter==='pending'?'bg-blue-600 text-white':'border'}`}>Pending</button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Priority:</span>
                <select value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)} className="border px-2 py-1 rounded">
                  <option value="any">Any</option>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>

            <TaskList tasks={filtered} onUpdate={updateTask} onDelete={deleteTask} />
          </div>
        </section>

      </div>
    </div>
  )
}
