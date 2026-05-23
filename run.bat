@echo off

echo Starting Django Backend...

start cmd /k "cd backend && venv\Scripts\activate && python manage.py runserver"

timeout /t 2

echo Starting React Frontend...

start cmd /k "cd frontend && npm run dev"