param([switch]$ForServer, [switch]$FromClipboard)

$ErrorActionPreference = 'Stop'
$secretDirectory = Join-Path ([Environment]::GetFolderPath('LocalApplicationData')) 'TRADE-HQ'
$secretPath = Join-Path $secretDirectory 'grok-key.xml'
$protectedKey = $null
$credential = $null
$entered = $null

try {
    if ($ForServer) {
        if (Test-Path -LiteralPath $secretPath -PathType Leaf) {
            $protectedKey = Import-Clixml -LiteralPath $secretPath
            $credential = [pscredential]::new('XAI_API_KEY', $protectedKey)
            [Console]::Out.Write($credential.GetNetworkCredential().Password)
        }
        exit 0
    }

    if ($FromClipboard) {
        Write-Host 'Click Copy next to the full key in the xAI API Console, then return here.'
        $protectedKey = Read-Host 'Press Enter to use clipboard, or paste the new inference key (hidden)' -AsSecureString
        if ($protectedKey.Length -eq 0) {
            $entered = Get-Clipboard -Raw
        } else {
            $credential = [pscredential]::new('XAI_API_KEY', $protectedKey)
            $entered = $credential.GetNetworkCredential().Password
        }
    } else {
        $protectedKey = Read-Host 'Paste your xAI API key (hidden)' -AsSecureString
        $credential = [pscredential]::new('XAI_API_KEY', $protectedKey)
        $entered = $credential.GetNetworkCredential().Password
    }

    $apiKey = ([string]$entered -replace '[\u200B\u200C\u200D\uFEFF]', '').Trim()
    if ($apiKey -match '^(?:XAI_API_KEY\s*=\s*|Bearer\s+)?["'']?(xai-[A-Za-z0-9_-]+)["'']?$') {
        $apiKey = $Matches[1]
    } elseif ($apiKey -match '^xai-[A-Za-z0-9_-]+(?:[\r\n]+[ \t]*[A-Za-z0-9_-]+)+$') {
        $apiKey = $apiKey -replace '\s', ''
    }
    if ($apiKey.StartsWith('grok_', [StringComparison]::OrdinalIgnoreCase)) {
        throw 'This looks like a Grok Build key. Create an inference API key at https://console.x.ai/team/default/api-keys. No credential was changed.'
    }
    if ($apiKey.Length -lt 16 -or $apiKey -notmatch '^[A-Za-z0-9_-]+$') {
        throw 'This input does not contain one complete API key. Use the Copy button on the new key dialog, not the masked key listed later. No credential was changed.'
    }
    $model = if ($env:XAI_MODEL) { $env:XAI_MODEL.Trim() } else { 'grok-4.7' }
    try {
        $models = Invoke-RestMethod -Uri 'https://api.x.ai/v1/models' -Method Get -TimeoutSec 15 -MaximumRedirection 0 -UseBasicParsing -Headers @{
            Authorization = 'Bearer ' + $apiKey
        }
    } catch {
        $status = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 0 }
        $reason = switch ($status) {
            401 { 'xAI rejected the API key (HTTP 401). Check that it is a current inference API key.' }
            403 { 'xAI denied access (HTTP 403). Check the key permissions and team in the API Console.' }
            429 { 'xAI rate-limited the request (HTTP 429). Try again shortly.' }
            0 { 'The request did not reach xAI. Check the network connection and try again.' }
            default { "xAI returned HTTP $status. Check the API Console and try again." }
        }
        throw ($reason + ' No credential was changed.')
    }
    if ($model -cnotin @($models.data.id)) {
        throw ('The key cannot use model ' + $model + '. No credential was changed.')
    }

    if ($protectedKey) { $protectedKey.Dispose() }
    $protectedKey = ConvertTo-SecureString -String $apiKey -AsPlainText -Force
    New-Item -Path $secretDirectory -ItemType Directory -Force | Out-Null
    $temporaryPath = Join-Path $secretDirectory ([IO.Path]::GetRandomFileName())
    try {
        $protectedKey | Export-Clixml -LiteralPath $temporaryPath
        if (Test-Path -LiteralPath $secretPath -PathType Leaf) {
            [IO.File]::Replace($temporaryPath, $secretPath, [NullString]::Value)
        } else {
            [IO.File]::Move($temporaryPath, $secretPath)
        }
    } finally {
        if (Test-Path -LiteralPath $temporaryPath) { Remove-Item -LiteralPath $temporaryPath }
    }
    Write-Host ('Grok API authentication and model access verified for ' + $model + '.')
} finally {
    $entered = $null
    $apiKey = $null
    if ($protectedKey) { $protectedKey.Dispose() }
}

