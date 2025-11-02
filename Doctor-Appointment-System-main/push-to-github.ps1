# GitHub Push Script for Doctor Appointment System

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "GitHub Setup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Git is installed
try {
    $gitVersion = git --version
    Write-Host "✅ Git is installed: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Git is not installed!" -ForegroundColor Red
    Write-Host "Please install Git from: https://git-scm.com/downloads" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
}

Write-Host ""

# Get GitHub username
$username = Read-Host "Enter your GitHub username"

# Get repository name
$repoName = Read-Host "Enter repository name (press Enter for 'doctor-appointment-system')"
if ([string]::IsNullOrWhiteSpace($repoName)) {
    $repoName = "doctor-appointment-system"
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Repository Details" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Username: $username" -ForegroundColor White
Write-Host "Repository: $repoName" -ForegroundColor White
Write-Host "URL: https://github.com/$username/$repoName" -ForegroundColor White
Write-Host ""

$confirm = Read-Host "Is this correct? (yes/no)"
if ($confirm -ne "yes") {
    Write-Host "Setup cancelled." -ForegroundColor Red
    exit
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 1: Initializing Git Repository" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Initialize Git
if (-not (Test-Path ".git")) {
    git init
    Write-Host "✅ Git initialized" -ForegroundColor Green
} else {
    Write-Host "⚠️  Git already initialized" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 2: Adding Files" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Add all files
git add .
Write-Host "✅ All files added to staging" -ForegroundColor Green

# Show status
Write-Host ""
Write-Host "Files to be committed:" -ForegroundColor Yellow
git status --short

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 3: Creating Commit" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

$commitMessage = Read-Host "Enter commit message (press Enter for default)"
if ([string]::IsNullOrWhiteSpace($commitMessage)) {
    $commitMessage = "Initial commit: Doctor Appointment System with beautiful medical-themed UI"
}

git commit -m "$commitMessage"
Write-Host "✅ Commit created" -ForegroundColor Green

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 4: Adding Remote Repository" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

$remoteUrl = "https://github.com/$username/$repoName.git"

# Check if remote exists
$remoteExists = git remote get-url origin 2>$null

if ($remoteExists) {
    Write-Host "⚠️  Remote 'origin' already exists" -ForegroundColor Yellow
    $updateRemote = Read-Host "Update remote URL? (yes/no)"
    if ($updateRemote -eq "yes") {
        git remote set-url origin $remoteUrl
        Write-Host "✅ Remote updated: $remoteUrl" -ForegroundColor Green
    }
} else {
    git remote add origin $remoteUrl
    Write-Host "✅ Remote added: $remoteUrl" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Step 5: Pushing to GitHub" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "⚠️  IMPORTANT: You will be prompted for GitHub credentials" -ForegroundColor Yellow
Write-Host ""
Write-Host "Authentication Options:" -ForegroundColor Cyan
Write-Host "  1. Username: Your GitHub username" -ForegroundColor White
Write-Host "  2. Password: Your Personal Access Token (NOT your GitHub password)" -ForegroundColor White
Write-Host ""
Write-Host "To create a Personal Access Token:" -ForegroundColor Yellow
Write-Host "  1. Go to: https://github.com/settings/tokens" -ForegroundColor Gray
Write-Host "  2. Click 'Generate new token (classic)'" -ForegroundColor Gray
Write-Host "  3. Select 'repo' scope" -ForegroundColor Gray
Write-Host "  4. Copy the token and use it as password" -ForegroundColor Gray
Write-Host ""

$ready = Read-Host "Ready to push? (yes/no)"
if ($ready -ne "yes") {
    Write-Host "Push cancelled. You can push later with: git push -u origin main" -ForegroundColor Yellow
    exit
}

Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Cyan

# Set main branch and push
git branch -M main

try {
    git push -u origin main
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host "✅ SUCCESS!" -ForegroundColor Green
    Write-Host "========================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Your project has been pushed to GitHub!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Repository URL:" -ForegroundColor Cyan
    Write-Host "  https://github.com/$username/$repoName" -ForegroundColor White
    Write-Host ""
    Write-Host "Next Steps:" -ForegroundColor Yellow
    Write-Host "  1. Visit your repository on GitHub" -ForegroundColor White
    Write-Host "  2. Add a description and topics" -ForegroundColor White
    Write-Host "  3. Share your project!" -ForegroundColor White
    Write-Host ""
} catch {
    Write-Host ""
    Write-Host "========================================" -ForegroundColor Red
    Write-Host "❌ Push Failed" -ForegroundColor Red
    Write-Host "========================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Common Issues:" -ForegroundColor Yellow
    Write-Host "  1. Authentication failed - Use Personal Access Token" -ForegroundColor White
    Write-Host "  2. Repository doesn't exist - Create it on GitHub first" -ForegroundColor White
    Write-Host "  3. Network issues - Check your internet connection" -ForegroundColor White
    Write-Host ""
    Write-Host "Error details:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
}

Write-Host ""
Read-Host "Press Enter to exit"
