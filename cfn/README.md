# CFN - Servidor de desarrollo

Estas instrucciones inician el servidor local (localhost) para este proyecto Vite + React.

## Requisitos

- Node.js 14+ (recomendado 18+)
- npm

## Iniciar el servidor

1. Abre PowerShell o la terminal integrada en VS Code.
2. Ve a la carpeta del proyecto:
   ```powershell
   Set-Location "c:\Users\gazav\OneDrive\Desktop\Iglesia CFN\CFNmx\cfn"
   ```
3. Instala dependencias (solo la primera vez o cuando cambien):
   ```powershell
   npm install
   ```
4. Inicia el servidor:
   ```powershell
   npm run dev
   ```
5. Abre tu navegador en:
   ```
   http://localhost:5173/
   ```

## Detener el servidor

Presiona `Ctrl + C` en la terminal donde esta ejecutandose.

## Notas

- Para exponer en red local:
  ```powershell
  npm run dev -- --host
  ```
