Write-Host "Starting Task Management System..." -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Yellow

# Start backend server
Write-Host "`nStarting backend server on port 5000..." -ForegroundColor Cyan
$backend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; Write-Host 'Backend Server' -ForegroundColor Green; npm run dev" -PassThru

# Wait a bit for backend to start
Start-Sleep -Seconds 3

# Start frontend server
Write-Host "Starting frontend server on port 3000..." -ForegroundColor Cyan
$frontend = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; Write-Host 'Frontend Server' -ForegroundColor Blue; npm run dev" -PassThru

Write-Host "`n================================================" -ForegroundColor Yellow
Write-Host "Both servers are starting!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Yellow
Write-Host "`nBackend:  http://localhost:5000" -ForegroundColor White
Write-Host "Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "`nPress Ctrl+C in each terminal window to stop the servers" -ForegroundColor Yellow
