# Install backend dependencies
Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
Set-Location backend
npm install

Write-Host "`nBackend dependencies installed successfully!" -ForegroundColor Green

# Install frontend dependencies
Write-Host "`nInstalling frontend dependencies..." -ForegroundColor Cyan
Set-Location ../frontend
npm install

Write-Host "`nFrontend dependencies installed successfully!" -ForegroundColor Green
Write-Host "`n================================================" -ForegroundColor Yellow
Write-Host "Installation complete!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Yellow
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Make sure MongoDB is running" -ForegroundColor White
Write-Host "2. Update backend/.env with your MongoDB connection string" -ForegroundColor White
Write-Host "3. Run .\start.ps1 to start both servers" -ForegroundColor White

Set-Location ..
