$ErrorActionPreference = 'Stop'

$port = 5097
$projectRoot = Split-Path -Parent $PSScriptRoot
$projectFile = Join-Path $projectRoot 'UiSpecDemoApi.csproj'

$alreadyListening = $false
$tcp = $null

try {
    $tcp = New-Object System.Net.Sockets.TcpClient
    $tcp.Connect('127.0.0.1', $port)
    $tcp.Close()
    $alreadyListening = $true
}
catch {
    if ($null -ne $tcp) {
        try {
            $tcp.Close()
        }
        catch {
        }
    }
}

if ($alreadyListening) {
    Write-Host ('Demo API already listening on port {0} - skipping duplicate start.' -f $port)
    Write-Host ('Now listening on: http://localhost:{0}' -f $port)

    exit 0
}

Set-Location $projectRoot

dotnet run --project $projectFile
