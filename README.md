# Task Manager Assessment

This project is a small Task Manager built with React + Vite and Tailwind CSS.

Features implemented:
- Login screen (stores session in `sessionStorage`).
- Task CRUD: add, edit (modal), delete (with confirmation), toggle complete/pending.
- Display: title, description, priority badge, due date, status.
- Filters: All, Completed, Pending, Priority filter.
- Debounced search (300ms) with elastic/partial substring matching.
- Session management using `sessionStorage`.
- Mock mailer: simulated cron that checks pending tasks every 20 minutes and logs mock emails; includes "Run Mailer" button to trigger immediately.

Run locally

1. Install packages

```powershell
cd "c:/Users/Kavya P/Desktop/nelo_assessment"
npm install
```

2. Run dev server

```powershell
npm run dev
```

Open http://localhost:5173 (Vite default) in your browser.

Git / Publish

1. Initialize git and push to GitHub:

```powershell
cd "c:/Users/Kavya P/Desktop/nelo_assessment"
git init
git add .
git commit -m "Initial task manager assessment"
# create a repo on GitHub (use the web UI) named task-manager-assessment
# then add remote, replace <your-repo-url> with the GitHub HTTPS URL
git remote add origin <your-repo-url>
git branch -M main
git push -u origin main
```

2. Email the repo link to `nelo.careers@gmail.com` as instructed.

Notes

- Tailwind is configured — if styles don't show, ensure dependencies were installed and dev server restarted.
- Tasks are saved in `localStorage` so they persist across reloads.
- Login session uses `sessionStorage` and will clear when the tab/window closes.
