# 🚀 DiloWallet Admin — Deploy a Firebase

## Páginas incluidas
| Ruta | Tarea de origen |
|------|----------------|
| `/dashboard` | Tarea 2 + 4 |
| `/clientes` | Tarea 6 (tabla) |
| `/clientes-panel` | Tarea 7 (cards) |
| `/perfil` | Tarea 8 |
| `/login` | Tarea 8 |

## Pasos para subir a Firebase

### 1. Instalar Firebase CLI (si no lo tienes)
```bash
npm install -g firebase-tools
```

### 2. Iniciar sesión
```bash
firebase login
```

### 3. Crear proyecto en Firebase Console
Ve a: https://console.firebase.google.com
→ Agregar proyecto → ponle nombre → desactivar Google Analytics (opcional)

### 4. Editar .firebaserc con tu project ID
```json
{
  "projects": {
    "default": "TU-PROJECT-ID"
  }
}
```
El project ID lo encuentras en Firebase Console → Configuración del proyecto.

### 5. Build de producción
```bash
npm install
ng build --configuration production
```

### 6. Deploy 🎉
```bash
firebase deploy
```

Al terminar verás algo como:
```
✔  Deploy complete!
Project Console: https://console.firebase.google.com/...
Hosting URL: https://tu-proyecto.web.app
```
