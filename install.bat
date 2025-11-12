@echo off
REM Script de instalación para Windows
REM Clínica Dental Premium

echo ==========================================
echo    Clinica Dental Premium - Instalador
echo ==========================================
echo.

echo Verificando requisitos previos...
echo.

REM Verificar Python
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Python no esta instalado
    pause
    exit /b 1
) else (
    echo [OK] Python esta instalado
    python --version
)

REM Verificar Node
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js no esta instalado
    pause
    exit /b 1
) else (
    echo [OK] Node.js esta instalado
    node --version
)

echo.
echo Instalando Backend (Django)...
echo.

cd backend

REM Crear entorno virtual
echo Creando entorno virtual...
python -m venv venv

REM Activar entorno virtual
echo Activando entorno virtual...
call venv\Scripts\activate.bat

REM Instalar dependencias
echo Instalando dependencias de Python...
pip install -r requirements.txt

REM Copiar .env.example a .env
if not exist .env (
    echo Creando archivo .env...
    copy .env.example .env
    echo [ADVERTENCIA] Por favor, edita backend\.env con tus credenciales de SQL Server
)

echo.
echo [OK] Backend instalado correctamente
echo.

cd ..

echo Instalando Frontend (React)...
echo.

cd frontend

echo Instalando dependencias de npm...
call npm install

echo.
echo [OK] Frontend instalado correctamente
echo.

cd ..

echo ==========================================
echo.
echo Instalacion completada!
echo.
echo Proximos pasos:
echo.
echo 1. Configura SQL Server y crea la base de datos:
echo    CREATE DATABASE dental_clinic;
echo.
echo 2. Edita backend\.env con tus credenciales
echo.
echo 3. Ejecuta las migraciones:
echo    cd backend
echo    venv\Scripts\activate
echo    python manage.py migrate
echo.
echo 4. Crea datos de ejemplo (opcional):
echo    python manage.py shell ^< create_sample_data.py
echo.
echo 5. Inicia los servidores:
echo.
echo    Terminal 1 - Backend:
echo    cd backend ^&^& venv\Scripts\activate ^&^& python manage.py runserver
echo.
echo    Terminal 2 - Frontend:
echo    cd frontend ^&^& npm run dev
echo.
echo Accede a:
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:8000
echo    Admin:    http://localhost:8000/admin
echo.
echo ==========================================
echo.
pause
