param([int]$WebPort=4173,[int]$ApiPort=8000)
$ErrorActionPreference='Stop'
$projectRoot=$PSScriptRoot
$localPython=Join-Path $projectRoot '.venv\Scripts\python.exe'
if(-not(Test-Path -LiteralPath $localPython)){throw 'Create the isolated .venv and install backend/requirements.txt first. See README.md.'}
if(-not $env:NEURO_SERVICE_TOKEN -or $env:NEURO_SERVICE_TOKEN.Length -lt 32){throw 'Set NEURO_SERVICE_TOKEN in this PowerShell session; do not paste it into a file or chat.'}
$assetConfig=Join-Path $projectRoot 'runtime\model_assets\PATHS.json'
if(Test-Path -LiteralPath $assetConfig){
    $assetValues=Get-Content -Raw -LiteralPath $assetConfig | ConvertFrom-Json
    foreach($entry in $assetValues.PSObject.Properties){if(-not [Environment]::GetEnvironmentVariable($entry.Name,'Process')){[Environment]::SetEnvironmentVariable($entry.Name,[string]$entry.Value,'Process')}}
    if(-not $env:NEURO_ENABLE_PREPARED_INFERENCE){$env:NEURO_ENABLE_PREPARED_INFERENCE='1'}
}
foreach($port in @($WebPort,$ApiPort)){if(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue){throw "Port $port is already in use. Stop the previous local service or choose another port."}}
$runDirectory=Join-Path $projectRoot 'runtime'
New-Item -ItemType Directory -Path $runDirectory -Force | Out-Null
# Match the audited CPU reference before TensorFlow is imported.
if(-not $env:TF_ENABLE_ONEDNN_OPTS){$env:TF_ENABLE_ONEDNN_OPTS='0'}
$env:NEURO_ALLOWED_ORIGINS="http://127.0.0.1:$WebPort"
$webProcess=Start-Process -FilePath $localPython -ArgumentList @('-m','http.server',"$WebPort",'--bind','127.0.0.1','--directory','dist') -WorkingDirectory $projectRoot -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $runDirectory 'web.out.log') -RedirectStandardError (Join-Path $runDirectory 'web.err.log')
try {
    $apiProcess=Start-Process -FilePath $localPython -ArgumentList @('-m','uvicorn','main:app','--host','127.0.0.1','--port',"$ApiPort",'--workers','1','--no-access-log') -WorkingDirectory (Join-Path $projectRoot 'backend') -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $runDirectory 'api.out.log') -RedirectStandardError (Join-Path $runDirectory 'api.err.log')
    Write-Host "Website: http://127.0.0.1:$WebPort"
    Write-Host "API: http://127.0.0.1:$ApiPort"
    Write-Host "Owned processes: website $($webProcess.Id), API $($apiProcess.Id). Stop with Ctrl+C in this launcher."
    Write-Host 'Readiness is displayed in the website connection screen; server startup alone does not mean inference is ready.'
    while(-not $webProcess.HasExited -and -not $apiProcess.HasExited){Start-Sleep -Seconds 1}
} finally {
    foreach($process in @($webProcess,$apiProcess)){if($process -and -not $process.HasExited){$process.Kill()}}
}
