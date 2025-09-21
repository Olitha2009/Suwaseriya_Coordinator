# Requires: Git installed and available on PATH

param(
    [string]$Message = "chore: sync from Cursor",
    [string]$Branch = "main",
    [string]$RemoteUrl = "https://github.com/Olitha2009/Suwaseriya_Coordinator.git",
    [switch]$Force
)

function Ensure-GitInstalled {
    $git = (Get-Command git -ErrorAction SilentlyContinue)
    if (-not $git) {
        Write-Error "Git is not installed or not on PATH. Please install Git for Windows and retry: https://git-scm.com/download/win"
        exit 1
    }
}

function Ensure-RepositoryInitialized {
    if (-not (Test-Path .git)) {
        git init | Out-Host
    }
}

function Ensure-Remote {
    param([string]$Url)

    $existing = git remote get-url origin 2>$null
    if ($LASTEXITCODE -ne 0) {
        git remote add origin $Url | Out-Host
    } elseif ($existing -ne $Url) {
        git remote set-url origin $Url | Out-Host
    }
}

function Build-AuthRemoteUrl {
    param([string]$Url)

    $token = $env:GH_TOKEN
    if ([string]::IsNullOrWhiteSpace($token)) {
        return $Url
    }

    # Insert token into https URL: https://<token>@github.com/owner/repo.git
    if ($Url -match '^https://') {
        $afterProtocol = $Url.Substring(8)
        return "https://$token@$afterProtocol"
    }
    return $Url
}

function Ensure-GitIdentity {
    $name = git config user.name
    $email = git config user.email

    if ([string]::IsNullOrWhiteSpace($name)) {
        $defaultName = $env:USERNAME
        if ([string]::IsNullOrWhiteSpace($defaultName)) { $defaultName = "cursor-user" }
        git config user.name $defaultName | Out-Host
    }
    if ([string]::IsNullOrWhiteSpace($email)) {
        $defaultEmail = "${env:USERNAME}@users.noreply.github.com"
        if ([string]::IsNullOrWhiteSpace($env:USERNAME)) { $defaultEmail = "cursor-user@users.noreply.github.com" }
        git config user.email $defaultEmail | Out-Host
    }
}

function Ensure-Branch {
    param([string]$Name)
    git branch -M $Name 2>$null | Out-Host
}

function Commit-And-Push {
    param([string]$Msg, [string]$BranchName, [string]$Remote)

    git add -A | Out-Host
    git commit -m $Msg 2>$null | Out-Host
    if ($LASTEXITCODE -ne 0) {
        # If there are no changes, allow empty commit for a consistent push if Force specified
        if ($Force.IsPresent) {
            git commit --allow-empty -m $Msg | Out-Host
        }
    }

    git push -u origin $BranchName | Out-Host
}

Write-Host "Deploy rule: pushing to '$Branch' on origin..." -ForegroundColor Cyan

Ensure-GitInstalled
Ensure-RepositoryInitialized

# Prefer token-authenticated remote if GH_TOKEN is present
$authRemote = Build-AuthRemoteUrl -Url $RemoteUrl
Ensure-Remote -Url $authRemote

Ensure-GitIdentity
Ensure-Branch -Name $Branch

Commit-And-Push -Msg $Message -BranchName $Branch -Remote $authRemote

if ($LASTEXITCODE -ne 0) {
    Write-Error "Push failed. If this is a private repo, set GH_TOKEN environment variable or sign in with 'git credential-manager'."
    exit 1
}

Write-Host "Push completed successfully." -ForegroundColor Green


