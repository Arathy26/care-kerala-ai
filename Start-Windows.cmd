@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  python -m venv .venv || goto fail
)
if not exist ".venv\care-ready" (
  echo Installing Care Kerala packages in a private environment...
  ".venv\Scripts\python.exe" -m pip install -r requirements.txt || goto fail
  echo ready > ".venv\care-ready"
)
".venv\Scripts\python.exe" setup_model.py || goto fail
".venv\Scripts\python.exe" server.py || goto fail
exit /b 0
:fail
echo Setup or launch failed. Check the error above and see README.md.
pause
exit /b 1
