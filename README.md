
##  Configuración inicial del proyecto

Después de clonar este repositorio, es necesario realizar los siguientes pasos antes de ejecutar la aplicación.

### 1. Instalar las dependencias

```bash
npm install
```

### 2. Generar el cliente de Prisma

```bash
npx prisma generate
```

### 3. Configurar las variables de entorno

Antes de ejecutar las migraciones, abre el archivo **`.env`** y actualiza las credenciales de tu base de datos, especialmente:

- Usuario de MySQL.
- Contraseña de MySQL.
- Nombre de la base de datos (si aplica).

Ejemplo:

```env
DATABASE_URL="mysql://USUARIO:CONTRASEÑA@localhost:3306/NOMBRE_BD"
```

### 4. Ejecutar las migraciones de la base de datos

Una vez configurado el archivo `.env`, ejecuta:

```bash
npx prisma migrate dev
```

---

 Con estos pasos el proyecto quedará listo para ejecutarse correctamente.
