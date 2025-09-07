<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Teslo Shop - Gateway

## Ejecutar en modo Desarrollo

1. Clonar repositorio.
2. Instalar dependencias.
```
npm install
```
3. Crear archivo `.env` basado en el archivo `.env.template`.
4. Levantar servidor Nats
```
docker run -d --name nats-main -p 4222:4222 -p 8222:8222 nats
```
5. Ejecutar app.
```
npm run start:dev
```
