@echo off
rem The Makefile for Windows: make dev in Command Prompt, .\make dev in PowerShell.
where node >nul 2>nul || (echo Node.js 22.12 or later is needed: https://nodejs.org/ & exit /b 1)
set "TASK=%~1"
if "%TASK%"=="" set "TASK=dev"
if "%TASK%"=="start" set "TASK=dev"
node "%~dp0tools\run.mjs" %TASK%
