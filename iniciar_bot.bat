@echo off
echo ===================================
echo 🍕 DBot WhatsApp - Pizzaria do Baiano
echo ===================================
echo.

echo Verificando Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js não encontrado!
    echo Baixe em: https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js encontrado

echo.
echo Verificando npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm não encontrado!
    pause
    exit /b 1
)
echo ✅ npm encontrado

echo.
echo Instalando dependências...
npm install

echo.
echo ===================================
echo 🚀 Iniciando Bot...
echo ===================================
echo.
echo 📱 Escaneie o QR code abaixo com WhatsApp Business:
echo.

npm start

pause