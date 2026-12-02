@echo off
setlocal
for %%I in (java.exe) do set "JAVA_EXE=%%~$PATH:I"
if not defined JAVA_EXE (
  echo Java was not found on PATH. Install JDK 17 or newer and reopen this terminal.
  exit /b 1
)
for %%I in ("%JAVA_EXE%") do set "JAVA_BIN=%%~dpI"
for %%I in ("%JAVA_BIN%..") do set "JAVA_HOME=%%~fI"
if not exist "%JAVA_HOME%\bin\java.exe" (
  echo Unable to determine JAVA_HOME from: %JAVA_EXE%
  exit /b 1
)
echo Using Java:
"%JAVA_HOME%\bin\java.exe" -version
echo.
call "%~dp0mvnw.cmd" spring-boot:run %*
exit /b %ERRORLEVEL%
