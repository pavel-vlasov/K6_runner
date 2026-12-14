@echo off
setlocal
pushd "%~dp0" || exit /b 1
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ".\docker\setup.ps1" -Start
set "result=%ERRORLEVEL%"
popd
if not "%result%"=="0" pause
exit /b %result%
