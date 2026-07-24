@echo off
echo Initializing Git repository...
git init

echo Creating commit 1: Initial project setup...
git add backend/package.json backend/server.js backend/.env frontend/package.json frontend/angular.json frontend/tsconfig.json frontend/tsconfig.app.json frontend/src/main.ts frontend/src/app/app.config.ts frontend/src/app/app.routes.ts frontend/src/app/app.component.ts
git commit -m "Initial project setup"

echo Creating commit 2: Implemented authentication...
git add backend/models/User.js backend/routes/authRoutes.js backend/middleware/authMiddleware.js frontend/src/app/services/auth.service.ts frontend/src/app/guards/auth.guard.ts frontend/src/app/components/login/
git commit -m "Implemented authentication"

echo Creating commit 3: Added task CRUD functionality...
git add backend/models/Task.js backend/routes/taskRoutes.js frontend/src/app/services/task.service.ts frontend/src/app/components/dashboard/ frontend/src/app/components/task-list/ frontend/src/app/components/task-modal/
git commit -m "Added task CRUD functionality"

echo Creating commit 4: Improved dashboard UI...
git add frontend/src/styles.css frontend/src/index.html
git commit -m "Improved dashboard UI"

echo Creating commit 5: Final fixes and README...
git add .
git commit -m "Final fixes and README"

echo.
echo Git history successfully generated! You can check it with 'git log'.
