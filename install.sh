#!/bin/bash

# Script de instalación para Clínica Dental Premium
# Para Linux/Mac

echo "🦷 =========================================="
echo "   Clínica Dental Premium - Instalador"
echo "========================================== 🦷"
echo ""

# Colores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Función para verificar comando
check_command() {
    if ! command -v $1 &> /dev/null; then
        echo -e "${RED}✗ $1 no está instalado${NC}"
        return 1
    else
        echo -e "${GREEN}✓ $1 está instalado${NC}"
        return 0
    fi
}

echo "📋 Verificando requisitos previos..."
echo ""

# Verificar Python
if check_command python3; then
    PYTHON_VERSION=$(python3 --version)
    echo "  $PYTHON_VERSION"
fi

# Verificar Node
if check_command node; then
    NODE_VERSION=$(node --version)
    echo "  Node $NODE_VERSION"
fi

# Verificar npm
if check_command npm; then
    NPM_VERSION=$(npm --version)
    echo "  npm $NPM_VERSION"
fi

echo ""
echo "🔧 Instalando Backend (Django)..."
echo ""

# Instalar backend
cd backend

# Crear entorno virtual
echo "📦 Creando entorno virtual..."
python3 -m venv venv

# Activar entorno virtual
echo "🔌 Activando entorno virtual..."
source venv/bin/activate

# Instalar dependencias
echo "📥 Instalando dependencias de Python..."
pip install -r requirements.txt

# Copiar .env.example a .env
if [ ! -f .env ]; then
    echo "📝 Creando archivo .env..."
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Por favor, edita backend/.env con tus credenciales de SQL Server${NC}"
fi

echo ""
echo -e "${GREEN}✅ Backend instalado correctamente${NC}"
echo ""

# Volver al directorio raíz
cd ..

echo "🎨 Instalando Frontend (React)..."
echo ""

# Instalar frontend
cd frontend

echo "📥 Instalando dependencias de npm..."
npm install

echo ""
echo -e "${GREEN}✅ Frontend instalado correctamente${NC}"
echo ""

# Volver al directorio raíz
cd ..

echo "=========================================="
echo ""
echo -e "${GREEN}🎉 ¡Instalación completada!${NC}"
echo ""
echo "📝 Próximos pasos:"
echo ""
echo "1. Configura SQL Server y crea la base de datos:"
echo "   CREATE DATABASE dental_clinic;"
echo ""
echo "2. Edita backend/.env con tus credenciales"
echo ""
echo "3. Ejecuta las migraciones:"
echo "   cd backend"
echo "   source venv/bin/activate"
echo "   python manage.py migrate"
echo ""
echo "4. Crea datos de ejemplo (opcional):"
echo "   python manage.py shell < create_sample_data.py"
echo ""
echo "5. Inicia los servidores:"
echo ""
echo "   Terminal 1 - Backend:"
echo "   cd backend && source venv/bin/activate && python manage.py runserver"
echo ""
echo "   Terminal 2 - Frontend:"
echo "   cd frontend && npm run dev"
echo ""
echo "🌐 Accede a:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:8000"
echo "   Admin:    http://localhost:8000/admin"
echo ""
echo "=========================================="
