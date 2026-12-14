@echo off
rem Turns on GitHub Pages for every repo listed on the hub.
rem Safe to re-run: repos that already have Pages get their branch updated.
rem Needs the GitHub CLI (gh). Install with: winget install GitHub.cli
setlocal
set OWNER=danielslloyd

where gh >nul 2>nul || (echo GitHub CLI not found. Install it with: winget install GitHub.cli & exit /b 1)
gh auth status >nul 2>nul || gh auth login

echo.
echo Serving each repo from the branch you have checked out locally.
echo.

call :branch danielslloyd.github.io master
call :branch Airbases master
call :branch Bugtower og-archive-consolidation
call :branch Canyon master
call :branch Chesscrawler merged-xp-hp-dungeon
call :branch DynamicPie master
call :branch drillsword master
call :branch Erosion master
call :branch Geoquiz claude/sandbox-quizzes-overhaul
call :branch Grahampunchesliam master
call :branch Isolines master
call :branch mapdraw master
call :branch Natac master
call :branch Paterfamilias claude/add-roman-provinces-svg-011CUrtJiDXNSL5BCUbPCpEG
call :branch PennyCheckers master
call :branch Planerts claude/space-rts-game-0186RPBeFZtYWgRao6sKCFC4
call :branch plangen master
call :branch pomodoro master
call :branch Regiments master
call :branch Statecraft master
call :branch Tycoon master
call :branch Wormhole master
call :branch sandbox claude/okcorral-prototype
call :branch SpaceFlier master

rem ArgentLionRampant builds with Vite, so it publishes through its own workflow.
echo ArgentLionRampant (GitHub Actions)
gh api -X POST repos/%OWNER%/ArgentLionRampant/pages -f build_type=workflow >nul 2>nul || gh api -X PUT repos/%OWNER%/ArgentLionRampant/pages -f build_type=workflow >nul 2>nul
gh workflow run pages.yml -R %OWNER%/ArgentLionRampant >nul 2>nul && echo   deploy started || echo   could not start the deploy; run it from the repo's Actions tab

rem Point the hub at play.lloyd.studio (needs the DNS record from README step 4).
echo Custom domain for the hub
gh api -X PUT repos/%OWNER%/danielslloyd.github.io/pages -f cname=play.lloyd.studio >nul 2>nul && echo   set to play.lloyd.studio || echo   not set yet; add it under Settings, Pages

echo.
echo Done. Pages can take a few minutes to build the first time.
exit /b 0

:branch
echo %~1 (%~2)
gh api -X POST repos/%OWNER%/%~1/pages -f "source[branch]=%~2" -f "source[path]=/" >nul 2>nul && (echo   turned on & exit /b 0)
gh api -X PUT repos/%OWNER%/%~1/pages -f "source[branch]=%~2" -f "source[path]=/" >nul 2>nul && (echo   updated & exit /b 0)
echo   FAILED - check the repo and branch exist on GitHub
exit /b 0
