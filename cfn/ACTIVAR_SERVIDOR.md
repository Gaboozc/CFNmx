# Activar Servidor de Desarrollo

## Paso a Paso

### Opción 1: Usando PowerShell (Windows)

1. **Abre PowerShell** o una terminal en tu computadora

2. **Navega a la carpeta del proyecto:**
   ```powershell
   Set-Location "c:\Users\gazav\OneDrive\Desktop\Iglesia CFN\CFNmx\cfn"
   ```

3. **Inicia el servidor de desarrollo:**
   ```powershell
   npm run dev
   ```

4. **Espera el mensaje de confirmación:**
   ```
   VITE v5.4.21 ready in XXXX ms
   ➜  Local:   http://localhost:5173/
   ```

5. **Abre tu navegador** y ve a: `http://localhost:5173/`

---

### Opción 2: Desde VS Code

1. **Abre VS Code** en la carpeta del proyecto
2. **Abre la terminal integrada:** `Ctrl + ñ` (o `Ctrl + backtick`)
3. **Ejecuta:**
   ```
   npm run dev
   ```
4. **Haz clic en el enlace** que aparece en la terminal o copia `http://localhost:5173/`

---

## Requisitos Previos

- ✅ **Node.js** instalado (versión 14 o superior)
- ✅ **npm** instalado
- ✅ Carpeta del proyecto en: `c:\Users\gazav\OneDrive\Desktop\Iglesia CFN\CFNmx\cfn`

---

## Verificar Instalación

Si aún no tienes Node.js, verifica con:
```powershell
node --version
npm --version
```

Si no está instalado, descárgalo de: https://nodejs.org/

---

## Detener el Servidor

Presiona `Ctrl + C` en la terminal donde está corriendo el servidor.

---

## Notas

- El puerto por defecto es **5173**
- Si quieres exponer el servidor en tu red, usa:
  ```powershell
  npm run dev -- --host
  ```
- El servidor se recarga automáticamente cuando haces cambios en los archivos
