@echo off
echo =========================================
echo TraceData AI - Local Server Startup
echo =========================================
echo.

:: Forcefully pull the latest PATH from the registry to ensure node works even if the terminal hasn't restarted
FOR /F "tokens=2* skip=2" %%a IN ('reg query "HKLM\SYSTEM\CurrentControlSet\Control\Session Manager\Environment" /v Path') DO set "SYSTEM_PATH=%%b"
FOR /F "tokens=2* skip=2" %%a IN ('reg query "HKCU\Environment" /v Path 2^>nul') DO set "USER_PATH=%%b"

set "PATH=%SYSTEM_PATH%;%USER_PATH%;%PATH%"

echo Checking built-in node path...
if exist "C:\Program Files\nodejs\npm.cmd" (
    set "PATH=C:\Program Files\nodejs\;%PATH%"
)

echo Starting Next.js development server...
echo.

call npm run dev
if errorlevel 1 (
    echo.
    echo Server stopped or encountered an error.
    pause
)
