export function checkPendingAndNotify(tasks){
  const pending = tasks.filter(t=> !t.completed)
  if(pending.length===0){
    console.log('[Mailer] No pending tasks to notify')
    return
  }
  pending.forEach(t=>{
    // Simulated email send
    console.log(`[Mailer] To: user@example.com | Subject: Reminder - ${t.title} | Due: ${t.dueDate}`)
  })
}
