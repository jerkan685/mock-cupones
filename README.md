# API de Cupones

Backend en Express para gestión de cupones de promociones.

## Instalación

```bash
npm install
```

## Uso local

```bash
npm start
```

El servidor correrá en `http://localhost:3000`

## Endpoints

### GET /coupons

Obtiene cupones filtrados por fecha y usuario.

**Query Parameters:**
- `date` (opcional): Fecha en formato YYYY-MM-DD
- `userId` (opcional): ID del usuario

**Ejemplo:**
```
GET /coupons?date=2025-12-10&userId=0f5b936a-f61e-4f65-bfde-5e91e3e7d436
```

**Comportamiento especial:**
- Cuando `userId=0f5b936a-f61e-4f65-bfde-5e91e3e7d436`: Devuelve máximo 2 cupones activos
- Otros usuarios: Devuelve todos los cupones activos que cumplan los filtros

## Despliegue en Render

1. Sube el código a GitHub
2. Conecta tu repositorio en Render
3. Render detectará automáticamente el proyecto Node.js
4. Usa el comando de inicio: `npm start`
