@echo off
REM Add Hermes DLL folder to PATH; keep Gradle working directory for relative bundle paths.
set "HERMESC_DIR=%~dp0..\..\node_modules\hermes-compiler\hermesc\win64-bin"
set "PATH=%HERMESC_DIR%;%PATH%"
"%HERMESC_DIR%\hermesc.exe" %*
