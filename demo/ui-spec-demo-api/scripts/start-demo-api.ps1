# No separate "stop" script or VS Code task: there is no reliable task-lifecycle hook when a compound task ends.
# This script runs `dotnet run` in the foreground in this console; Windows tears down the child when the console
# closes (or Ctrl+C stops Kestrel). If the port was busy, we kill the old listener first so *this* session owns dotnet.
param(
    [bool] $KillExistingIfPortInUse = $true
)

$ErrorActionPreference = 'Stop'

$port = 5097
$projectRoot = Split-Path -Parent $PSScriptRoot
$projectFile = Join-Path $projectRoot 'UiSpecDemoApi.csproj'

function Get-ListenerProcessIds {
    param([int] $ListenPort)

    $processIds = @()

    try {
        $connections = Get-NetTCPConnection -LocalPort $ListenPort -State Listen -ErrorAction Stop

        foreach ($connection in $connections) {
            if ($connection.OwningProcess -gt 0) {
                $processIds += $connection.OwningProcess
            }
        }
    }
    catch {
        return @()
    }

    return ($processIds | Sort-Object -Unique)
}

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
    if ($KillExistingIfPortInUse) {
        $processIds = Get-ListenerProcessIds -ListenPort $port

        foreach ($processId in $processIds) {
            try {
                $processName = (Get-Process -Id $processId -ErrorAction Stop).ProcessName
                Write-Host ('Port {0} is in use by {1} (PID {2}); stopping it so this terminal can own the demo API.' -f $port, $processName, $processId)
                Stop-Process -Id $processId -Force -ErrorAction Stop
            }
            catch {
                Write-Error ('Could not free port {0} (PID {1}): {2}' -f $port, $processId, $_.Exception.Message)

                exit 1
            }
        }

        Write-Host 'Starting demo API in this terminal (closing this terminal stops the API).'
    }
    else {
        Write-Host ('Demo API already listening on port {0} - skipping duplicate start.' -f $port)
        Write-Host ('Now listening on: http://localhost:{0}' -f $port)

        exit 0
    }
}

Set-Location $projectRoot

dotnet run --project $projectFile
