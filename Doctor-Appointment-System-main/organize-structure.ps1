# PowerShell Script to Organize Project Structure
# This script creates a docs folder and moves all documentation files

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Project Structure Organization Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Create docs folder if it doesn't exist
if (-not (Test-Path "docs")) {
    New-Item -ItemType Directory -Path "docs" | Out-Null
    Write-Host "✅ Created 'docs' folder" -ForegroundColor Green
} else {
    Write-Host "📁 'docs' folder already exists" -ForegroundColor Yellow
}

# List of documentation files to move
$docFiles = @(
    "ADD_SIX_DOCTORS_GUIDE.md",
    "ALL_12_DOCTORS.md",
    "ALL_LOGIN_CREDENTIALS.md",
    "ALL_USER_CREDENTIALS.md",
    "APPLY_DOCTOR_FIXED.md",
    "APPOINTMENT_TIME_DEBUG_GUIDE.md",
    "APPOINTMENT_TIME_FIXED.md",
    "BEAUTIFUL_UI_UPDATED.md",
    "COMPLETE_UPDATE_SUMMARY.md",
    "DATE_TIME_FIXED.md",
    "DOCTORS_ADDED.md",
    "DOCTOR_CONTACT_SYSTEM.md",
    "FIX_APPOINTMENTS_GUIDE.md",
    "HOMEPAGE_FIXED.md",
    "MONGODB_ATLAS_SETUP.md",
    "MONGODB_CONNECTION_STATUS.md",
    "MONGODB_SETUP.md",
    "NEW_HOMEPAGE_COMPLETE.md",
    "NOTIFICATION_SYSTEM_GUIDE.md",
    "PATIENTS_DATE_TIME_DEBUG.md",
    "PATIENTS_DATE_TIME_FIXED.md",
    "PATIENTS_PAGE_ADDED.md",
    "PATIENTS_UNIQUE_NAMES_GUIDE.md",
    "PHONE_NUMBER_ADDED.md",
    "PROFILE_FIXED.md",
    "PROJECT_COMPLETE.md",
    "QUICK_START.md",
    "READY_TO_USE.md",
    "RECONNECT_MONGODB.md",
    "REFRESH_BROWSER_GUIDE.md",
    "START_HERE.md",
    "TESTING_GUIDE.md",
    "TEST_APPOINTMENT_TIME.md",
    "UI_QUICK_START.md",
    "USER_SWITCH_FIXED.md"
)

Write-Host ""
Write-Host "Moving documentation files to docs folder..." -ForegroundColor Cyan
Write-Host ""

$movedCount = 0
$skippedCount = 0

foreach ($file in $docFiles) {
    if (Test-Path $file) {
        try {
            Move-Item -Path $file -Destination "docs\" -Force
            Write-Host "  ✅ Moved: $file" -ForegroundColor Green
            $movedCount++
        } catch {
            Write-Host "  ❌ Error moving: $file" -ForegroundColor Red
            $skippedCount++
        }
    } else {
        Write-Host "  ⚠️  Not found: $file" -ForegroundColor Yellow
        $skippedCount++
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Summary:" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Moved: $movedCount files" -ForegroundColor Green
Write-Host "  Skipped: $skippedCount files" -ForegroundColor Yellow
Write-Host ""

# Create scripts folder and move script files
Write-Host "Creating 'scripts' folder for utility scripts..." -ForegroundColor Cyan

if (-not (Test-Path "scripts")) {
    New-Item -ItemType Directory -Path "scripts" | Out-Null
    Write-Host "✅ Created 'scripts' folder" -ForegroundColor Green
} else {
    Write-Host "📁 'scripts' folder already exists" -ForegroundColor Yellow
}

$scriptFiles = @(
    "addFourMoreDoctors.js",
    "addMoreDoctors.js",
    "addMultipleUsers.js",
    "addSixMoreDoctors.js",
    "fixAppointments.js",
    "seedData.js"
)

Write-Host ""
Write-Host "Moving script files to scripts folder..." -ForegroundColor Cyan
Write-Host ""

$scriptMovedCount = 0

foreach ($file in $scriptFiles) {
    if (Test-Path $file) {
        try {
            Move-Item -Path $file -Destination "scripts\" -Force
            Write-Host "  ✅ Moved: $file" -ForegroundColor Green
            $scriptMovedCount++
        } catch {
            Write-Host "  ❌ Error moving: $file" -ForegroundColor Red
        }
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Organization Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "New Structure:" -ForegroundColor Yellow
Write-Host "  📂 docs/          - All documentation files ($movedCount files)" -ForegroundColor White
Write-Host "  📂 scripts/       - All utility scripts ($scriptMovedCount files)" -ForegroundColor White
Write-Host "  📂 client/        - Frontend React app" -ForegroundColor White
Write-Host "  📂 config/        - Backend configuration" -ForegroundColor White
Write-Host "  📂 controllers/   - Backend controllers" -ForegroundColor White
Write-Host "  📂 models/        - Database models" -ForegroundColor White
Write-Host "  📂 routes/        - API routes" -ForegroundColor White
Write-Host "  📂 middlewares/   - Middleware functions" -ForegroundColor White
Write-Host ""
Write-Host "✨ Your project is now better organized!" -ForegroundColor Green
Write-Host ""
