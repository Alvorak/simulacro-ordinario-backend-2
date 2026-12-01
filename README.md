
# Simulacro Ordinario Backend 2

Este proyecto corresponde a un simulacro de examen ordinario de la asignatura de Backend. El objetivo es desarrollar una API utilizando Node.js, TypeScript, Apollo Server, GraphQL y MongoDB, trabajando con operaciones CRUD y relaciones entre objetos.

## Enunciado: coches y concesionarios

Se debe desarrollar una API GraphQL que permita gestionar dos entidades:

- **Car**: representa un coche y contiene su identificador, modelo, marca, año, color y precio.
- **Dealer**: representa un concesionario y contiene su identificador, nombre, ubicación y una lista de coches asociados.

Un concesionario puede tener varios coches. Al consultar un concesionario, se deberá resolver correctamente la relación con sus coches.

La implementación deberá respetar el schema GraphQL proporcionado en el enunciado.

## Operaciones requeridas

### Queries

| Operación | Descripción |
|---|---|
| `cars` | Obtener todos los coches. |
| `car` | Obtener un coche por su ID. |
| `dealers` | Obtener todos los concesionarios. |
| `dealer` | Obtener un concesionario por su ID. |

### Mutations

| Operación | Descripción |
|---|---|
| `createCar` | Crear un coche. |
| `changeCar` | Modificar los datos de un coche. |
| `createDealer` | Crear un concesionario. |
| `changeDealer` | Modificar los datos de un concesionario. |
| `addCarToDealer` | Añadir un coche a un concesionario. |
| `deleteCarFromDealer` | Eliminar la asociación entre un coche y un concesionario. |
| `deleteDealer` | Eliminar un concesionario. |

## Instalación y configuración

1. Clona el repositorio y entra en su carpeta:

   ```bash
   git clone https://github.com/Alvorak/simulacro-ordinario-backend-2.git
   cd simulacro-ordinario-backend-2
   ```

2. Instala las dependencias:

   ```bash
   npm ci
   ```

3. Prepara la configuración local:

   ```bash
   cp .env.example .env
   ```

4. Edita el archivo `.env` con la URI de tu instancia de MongoDB. Puedes cambiar también `MONGODB_DB` si quieres utilizar otra base de datos.

   **No subas el archivo `.env` a Git.**

5. Arranca el servidor:

   ```bash
   npm run dev
   ```

   La API GraphQL deberá estar disponible en:

   http://localhost:4000

## Tests automatizados

Esta prueba dispone de tests automatizados para la autoevaluación del ejercicio.

**IMPORTANTE: para que los tests funcionen correctamente, el servidor debe ejecutarse en el puerto 4000.**

Los tests automatizados se encuentran en el siguiente repositorio:

[ExamenFinalAutomatizado](https://github.com/YBlas/ExamenFinalAutomatizado)

Dentro del mismo repositorio se encuentran las instrucciones necesarias para instalar y ejecutar los tests.

Recuerda mantener el servidor de la API en ejecución mientras realizas las pruebas.

## Tecnologías utilizadas

- Node.js
- TypeScript
- Apollo Server
- GraphQL
- MongoDB

## Guardar y subir los cambios

Una vez realizada la implementación, puedes guardar y subir los cambios a tu repositorio mediante:

```bash
git add .
git commit -m "Implementación del simulacro ordinario"
git push
```
