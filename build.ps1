# PowerShell 7 on Windows, Node.js 24. No network access required.
[CmdletBinding()]
param([string]$SigningDirectory = (Join-Path $HOME '.workcalendar-signing'))
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$SigningDirectory = [IO.Path]::GetFullPath($SigningDirectory)
if (($SigningDirectory + '\').StartsWith($PSScriptRoot + '\',[StringComparison]::OrdinalIgnoreCase)) {
    throw 'Choose a signing directory outside the source tree.'
}
$env:WC_KEY = Join-Path $SigningDirectory 'calendar.key'
$env:WC_CERT = Join-Path $SigningDirectory 'calendar.der'
if (!(Test-Path -LiteralPath $env:WC_KEY) -and !(Test-Path -LiteralPath $env:WC_CERT)) {
    [IO.Directory]::CreateDirectory($SigningDirectory) | Out-Null
    $rsa = [Security.Cryptography.RSA]::Create(3072)
    try {
        $request = [Security.Cryptography.X509Certificates.CertificateRequest]::new(
            'CN=WorkCalendar local build', $rsa, [Security.Cryptography.HashAlgorithmName]::SHA256,
            [Security.Cryptography.RSASignaturePadding]::Pkcs1)
        $certificate = $request.CreateSelfSigned([DateTimeOffset]::UtcNow.AddDays(-1), [DateTimeOffset]::UtcNow.AddYears(30))
        [IO.File]::WriteAllBytes($env:WC_KEY, $rsa.ExportPkcs8PrivateKey())
        [IO.File]::WriteAllBytes($env:WC_CERT, $certificate.RawData)
    } finally { $rsa.Dispose() }
}
if (!(Test-Path -LiteralPath $env:WC_KEY) -or !(Test-Path -LiteralPath $env:WC_CERT)) {
    throw 'Incomplete signing pair. Restore the missing file before continuing.'
}
function Invoke-CalendarStep([string]$Script) {
    node $Script
    if ($LASTEXITCODE -ne 0) { throw "Build failed in $Script" }
}
Invoke-CalendarStep 'calendar.js'
Invoke-CalendarStep 'resources.js'
& ./icons.ps1
Invoke-CalendarStep 'sign.js'
Invoke-CalendarStep 'simulate.js'
Get-FileHash -Algorithm SHA256 -LiteralPath './WorkCalendar.apk'
