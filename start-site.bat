@echo off
rem Serves the built React site (dist\) with Python, so Node is not needed just to view it.
cd /d "%~dp0dist"
start "" http://127.0.0.1:8765/
python -m http.server 8765 --bind 127.0.0.1
