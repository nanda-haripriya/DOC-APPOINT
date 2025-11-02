# PowerShell script to set up environment variables for Doctor Appointment System

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Doctor Appointment System - Environment Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env already exists
if (Test-Path ".env") {
    Write-Host "⚠️  .env file already exists!" -ForegroundColor Yellow
    $response = Read-Host "Do you want to overwrite it? (yes/no)"
    if ($response -ne "yes") {
        Write-Host "Setup cancelled." -ForegroundColor Red
        exit
    }
}

# Copy .env-sample to .env
Copy-Item ".env-sample" ".env"
Write-Host "✅ Created .env file from .env-sample" -ForegroundColor Green
Write-Host ""

# Generate JWT Secret
Write-Host "📝 Generating JWT Secret..." -ForegroundColor Cyan
$jwtSecret = -join ((48..57) + (65..90) + (97..122) | Get-Random -Count 64 | ForEach-Object {[char]$_})
Write-Host "✅ JWT Secret generated" -ForegroundColor Green
Write-Host ""

# Update .env file with JWT secret
$envContent = Get-Content ".env"
$envContent = $envContent -replace "JWT_SECRET=your_jwt_secret_key_here_make_it_random_and_long", "JWT_SECRET=$jwtSecret"
$envContent | Set-Content ".env"

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Get your MongoDB Atlas connection string:" -ForegroundColor White
Write-Host "   - Go to https://www.mongodb.com/cloud/atlas" -ForegroundColor Gray
Write-Host "   - Create a free cluster (M0)" -ForegroundColor Gray
Write-Host "   - Get connection string from Connect button" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Edit the .env file and replace the MONGO_URL:" -ForegroundColor White
Write-Host "   mongodb+srv://username:password@cluster.mongodb.net/doctor_appointment" -ForegroundColor Gray
Write-Host ""
Write-Host "   Replace the placeholders:" -ForegroundColor Yellow
Write-Host "   - username with your MongoDB username" -ForegroundColor Gray
Write-Host "   - password with your MongoDB password" -ForegroundColor Gray
Write-Host "   - cluster with your cluster URL" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Start the application:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "✅ JWT_SECRET has been automatically generated!" -ForegroundColor Green
Write-Host ""
Write-Host "📖 For detailed setup instructions, see MONGODB_ATLAS_SETUP.md" -ForegroundColor Cyan
Write-Host ""
