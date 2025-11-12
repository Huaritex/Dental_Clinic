# Guía para Subir el Proyecto a GitHub

## 📋 Pasos para Subir el Proyecto

### 1️⃣ Inicializar Git en el Proyecto

```bash
cd /home/huaritex/Desktop/dental
git init
```

### 2️⃣ Crear archivo .gitignore principal

Ya tienes archivos .gitignore en backend y frontend, pero necesitas uno en la raíz:

```bash
# En la raíz del proyecto
cat > .gitignore << 'EOF'
# Python
*.pyc
__pycache__/
*.py[cod]
*$py.class
*.so
.Python
venv/
env/
ENV/

# Node
node_modules/
dist/
dist-ssr/
*.local

# Environment variables
.env
.env.local
.env.production

# IDEs
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Database
*.sqlite3
*.db

# Logs
*.log
npm-debug.log*

# Build files
build/
*.egg-info/
EOF
```

### 3️⃣ Agregar todos los archivos

```bash
git add .
```

### 4️⃣ Hacer el primer commit

```bash
git commit -m "🦷 Initial commit: Complete Dental Clinic Management System

Features:
- Django REST API with SQL Server
- React frontend with Vite
- Patient management system
- Appointment booking system
- Treatment catalog
- Modern UI/UX with animations
- Responsive design
- Complete documentation"
```

### 5️⃣ Crear repositorio en GitHub

**Opción A: Desde la terminal (requiere GitHub CLI)**
```bash
# Instalar GitHub CLI si no lo tienes
# sudo pacman -S github-cli  # Arch Linux
# sudo apt install gh  # Debian/Ubuntu

gh auth login
gh repo create dental-clinic-system --public --source=. --remote=origin
git push -u origin main
```

**Opción B: Desde el navegador (Recomendado)**
1. Ve a https://github.com/new
2. Nombre del repositorio: `dental-clinic-system`
3. Descripción: "Sistema completo de gestión de clínica dental con reservas online"
4. Selecciona "Public" o "Private"
5. NO inicialices con README (ya lo tienes)
6. Click en "Create repository"

### 6️⃣ Conectar con el repositorio remoto

GitHub te mostrará comandos, pero generalmente son:

```bash
git remote add origin https://github.com/TU_USUARIO/dental-clinic-system.git
git branch -M main
git push -u origin main
```

### 7️⃣ Verificar que todo subió correctamente

```bash
git status
git log --oneline
```

---

## 🔐 Configuración de Variables de Entorno

### ⚠️ IMPORTANTE: Seguridad

Antes de subir, asegúrate de que tu archivo `.env` NO se suba:

```bash
# Verificar que .env está ignorado
git status

# Si aparece .env, agrégalo al .gitignore
echo ".env" >> .gitignore
echo "backend/.env" >> .gitignore
git add .gitignore
git commit -m "Add .env to gitignore"
```

### 📝 Documentar variables de entorno

Crea un archivo `.env.example` en la raíz (ya existe en backend):

```bash
# En la raíz del proyecto
cat > .env.example << 'EOF'
# Backend Environment Variables
# Copiar a backend/.env y llenar con valores reales

SECRET_KEY=your-secret-key-here
DB_NAME=dental_clinic
DB_USER=sa
DB_PASSWORD=YourSecurePassword123
DB_HOST=localhost
DB_PORT=1433
EOF
```

---

## 📱 Comandos Git Útiles

### Ver estado del repositorio
```bash
git status
```

### Ver historial de commits
```bash
git log --oneline --graph --all
```

### Agregar cambios específicos
```bash
git add archivo.py
git add carpeta/
```

### Hacer commit de cambios
```bash
git commit -m "Descripción del cambio"
```

### Subir cambios
```bash
git push
```

### Ver archivos ignorados
```bash
git status --ignored
```

---

## 🌿 Trabajar con Ramas (Branches)

### Crear una rama para desarrollo
```bash
git checkout -b desarrollo
```

### Cambiar entre ramas
```bash
git checkout main
git checkout desarrollo
```

### Fusionar ramas
```bash
git checkout main
git merge desarrollo
```

---

## 📦 Releases y Tags

### Crear una versión
```bash
git tag -a v1.0.0 -m "Primera versión estable"
git push origin v1.0.0
```

---

## 🎯 Configuración Recomendada del Repositorio

### README.md en GitHub
El README.md principal ya está perfecto y se verá así en GitHub.

### Agregar Topics en GitHub
En la página del repositorio, agrega estos topics:
- `django`
- `react`
- `sql-server`
- `dental-clinic`
- `appointment-booking`
- `healthcare`
- `vite`
- `framer-motion`
- `python`
- `javascript`

### Configurar GitHub Pages (opcional)
Si quieres publicar el frontend:
1. Settings → Pages
2. Source: Deploy from branch
3. Branch: main → /frontend/dist

---

## 🔄 Actualizar el Repositorio

Después de hacer cambios:

```bash
# Ver cambios
git status

# Agregar cambios
git add .

# Commit
git commit -m "Descripción de los cambios"

# Subir
git push
```

---

## 👥 Colaboración

### Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/dental-clinic-system.git
cd dental-clinic-system
```

### Pull (traer cambios)
```bash
git pull origin main
```

---

## 📋 Checklist Antes de Subir

- [ ] `.env` está en `.gitignore`
- [ ] `node_modules/` está en `.gitignore`
- [ ] `venv/` está en `.gitignore`
- [ ] Archivos de base de datos locales están ignorados
- [ ] README.md está completo
- [ ] Licencia está incluida (opcional)
- [ ] Sin credenciales en el código

---

## 🎨 Insignias para el README

Agrega estas insignias al inicio de tu README.md:

```markdown
![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Django](https://img.shields.io/badge/Django-4.2.7-green.svg)
![React](https://img.shields.io/badge/React-18.2-61dafb.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)
![Status](https://img.shields.io/badge/Status-Active-success.svg)
```

---

## ⚡ Comandos Rápidos Todo-en-Uno

### Primera vez subiendo:
```bash
cd /home/huaritex/Desktop/dental
git init
git add .
git commit -m "🦷 Initial commit: Complete Dental Clinic System"
git remote add origin https://github.com/TU_USUARIO/dental-clinic-system.git
git branch -M main
git push -u origin main
```

### Actualizaciones posteriores:
```bash
git add .
git commit -m "Descripción del cambio"
git push
```

---

¡Listo! Tu proyecto estará en GitHub y visible para todo el mundo 🚀
