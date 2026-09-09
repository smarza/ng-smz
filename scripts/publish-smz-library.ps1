#requires -Version 5.1
<#
.SYNOPSIS
  Compila (production) e executa npm publish num pacote @ngx-smz/* gerado em dist/.

.DESCRIPTION
  Fluxo: npm run build-prod-smz-ui ou build-prod-smz-ui-layout na raiz do repositório,
  depois npm publish na pasta de saída do ng-packagr (dist/ngx-smz-ui ou dist/ngx-smz-ui-layout).

.PARAMETER Package
  core  -> @ngx-smz/core  (projects/ngx-smz-ui, dist/ngx-smz-ui)
           Preferir: npm run publish:core  (scripts/publish-smz-ui.mjs, auth por token)
  layout -> @ngx-smz/layout (projects/ngx-smz-ui-layout, dist/ngx-smz-ui-layout)
           Preferir: npm run publish:layout  (mesmo script Node, auth por token)

.PARAMETER SkipBuild
  Apenas publica a pasta dist (útil se já compilaste).

.PARAMETER DryRun
  Passa --dry-run ao npm publish.

.PARAMETER Tag
  Dist-tag npm (ex.: next, beta).

.PARAMETER Registry
  URL do registry (ex.: https://registry.npmjs.org/).

.PARAMETER SkipAuthCheck
  Não executa npm whoami antes do publish (apenas se souberes o que estás a fazer).

.EXAMPLE
  .\scripts\publish-smz-library.ps1 -Package core

.EXAMPLE
  .\scripts\publish-smz-library.ps1 -Package layout -DryRun

.EXAMPLE
  .\scripts\publish-smz-library.ps1 -Package core -Tag next
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true, Position = 0)]
    [ValidateSet('core', 'layout')]
    [string] $Package,

    [switch] $SkipBuild,

    [switch] $DryRun,

    [string] $Tag,

    [string] $Registry,

    [switch] $SkipAuthCheck
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

try
{
    [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
}
catch
{
    # ignora ambientes sem consola
}

$repositoryRoot = Resolve-Path (Join-Path $PSScriptRoot '..')
Set-Location $repositoryRoot

$definitions = @{
    core   = @{
        BuildScript = 'build-prod-smz-ui'
        DistFolder  = 'dist/ngx-smz-ui'
        Label       = '@ngx-smz/core'
    }
    layout = @{
        BuildScript = 'build-prod-smz-ui-layout'
        DistFolder  = 'dist/ngx-smz-ui-layout'
        Label       = '@ngx-smz/layout'
    }
}

$config = $definitions[$Package]
$distPath = Join-Path $repositoryRoot $config.DistFolder

if (-not $SkipAuthCheck)
{
    $previousErrorPreference = $ErrorActionPreference
    $ErrorActionPreference = 'SilentlyContinue'
    try
    {
        $whoamiOutput = npm whoami 2>&1
        $whoSucceeded = $?
    }
    finally
    {
        $ErrorActionPreference = $previousErrorPreference
    }

    $npmUser = $null
    if ($whoSucceeded -and $null -ne $whoamiOutput)
    {
        $npmUser = [string]$whoamiOutput
        $npmUser = $npmUser.Trim()
    }

    if ([string]::IsNullOrWhiteSpace($npmUser))
    {
        Write-Host ""
        Write-Host "npm: sem sessao valida (costuma ser E401 Unauthorized)." -ForegroundColor Yellow
        Write-Host "  - Corre: npm login" -ForegroundColor Yellow
        Write-Host "  - Se usas token em .npmrc, renova em https://www.npmjs.com/ (tokens expiram)." -ForegroundColor Yellow
        Write-Host "  - Confirma: npm config get registry   (deve ser https://registry.npmjs.org/ para publicar no npmjs)" -ForegroundColor Yellow
        Write-Host ""
        throw "Autenticacao npm em falta. npm login ou atualiza o token."
    }

    Write-Host ("npm user: {0}`n" -f $npmUser) -ForegroundColor DarkGray
}

if (-not $SkipBuild)
{
    Write-Host "Building $($config.Label) (npm run $($config.BuildScript))..." -ForegroundColor Cyan
    npm run $config.BuildScript
    if (-not $?)
    {
        throw "Build falhou: npm run $($config.BuildScript)"
    }
}

$packageJsonPath = Join-Path $distPath 'package.json'
if (-not (Test-Path -LiteralPath $packageJsonPath))
{
    Write-Error "Não existe package.json em '$distPath'. Corre o build ou verifica o dest em ng-package.json."
}

$pkg = Get-Content -LiteralPath $packageJsonPath -Raw | ConvertFrom-Json
Write-Host ("Pacote: {0} | version {1}" -f $pkg.name, $pkg.version) -ForegroundColor Green
Write-Host ("Pasta:  {0}" -f $distPath) -ForegroundColor Gray

$publishArguments = @('publish')
if ($DryRun)
{
    $publishArguments += '--dry-run'
}

if (-not [string]::IsNullOrWhiteSpace($Tag))
{
    $publishArguments += @('--tag', $Tag)
}

if (-not [string]::IsNullOrWhiteSpace($Registry))
{
    $publishArguments += @('--registry', $Registry)
}

Push-Location $distPath
try
{
    Write-Host "Executando: npm $($publishArguments -join ' ')" -ForegroundColor Cyan
    & npm @publishArguments
    if (-not $?)
    {
        exit 1
    }
}
finally
{
    Pop-Location
}
