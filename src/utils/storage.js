const SESSION_KEY = 'tm_session_v1'
const TASKS_KEY = 'tm_tasks_v1'

export function saveSession(user){
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user))
}
export function getSession(){
  const raw = sessionStorage.getItem(SESSION_KEY)
  return raw ? JSON.parse(raw) : null
}
export function clearSession(){
  sessionStorage.removeItem(SESSION_KEY)
}

export function loadTasks(){
  const raw = localStorage.getItem(TASKS_KEY)
  return raw ? JSON.parse(raw) : []
}
export function saveTasks(tasks){
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}
