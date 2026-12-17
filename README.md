<p align="center">
  <img src=".github/banner.jpeg" alt="Ivan Microservices Lab Banner" />
</p>

So, uh, I still have mixed feelings about raw Node.js...

This is still a no-serious-intentions practice repository—not meant to be enterprise-grade architecture—but **cleaner, more structured, and more professional** (as much as raw Node.js allows) than my previous [Todos REST API](https://github.com/AdamNoir/nodejs-todo-api). After leaning heavily into NestJS, this is a way to keep sharp on Node.js and TypeScript fundamentals while wiring up user authentication with JWT, MongoDB persistence, Docker, and Swagger API documentation.

## Tech stack

- [Node.js](https://nodejs.org/): JavaScript runtime built on Chrome's V8 engine for executing server-side code.
- [Express](https://expressjs.com/): Minimal and flexible Node.js web framework used to structure routes, middlewares, and controllers.
- [MongoDB](https://www.mongodb.com/): Document-oriented NoSQL database used to store users and products.
- [Mongoose](https://mongoosejs.org/): Object Data Modeling (ODM) library for MongoDB and Node.js used to define schemas and queries.
- [Docker](https://www.docker.com/): Containerization platform for running MongoDB and supporting services consistently across environments.
- [tsoa](https://tsoa-community.github.io/docs/): TypeScript-first framework and CLI that generates Express routes and OpenAPI specifications from typed controllers and decorators.

## Commands

All commands are run from the root of the project in a terminal (`pnpm` or `npm`):

| Command | Action |
| :--- | :--- |
| `npm install` | Installs project dependencies |
| `npm run dev` | Starts the local development server with hot reload on `localhost:3000` |
| `npm run build` | Compiles TypeScript and builds the production bundle into `./dist/` |
| `npm start` | Runs the compiled production build from `./dist/` |

## Setup Database

Start the database container with Docker Compose:

```bash
docker compose up -d
```

Make sure the database is ready and the connection settings in .env match your Docker configuration.

## API Documentation
Interactive API documentation is available through Swagger UI.

Once the application is running, open:

**http://localhost:3000/api/docs**

Swagger lets you explore available endpoints, inspect request and response schemas, and execute requests directly from your browser.

## API Endpoints (So far...)

Base URL: `http://localhost:3000/api`

### Auth

| Method   | Endpoint        | Description              |
| -------- | --------------- | ------------------------ |
| `POST`   | `/register`     | Create a todo         |
| `POST`    | `/login`     | Retrieve all todos    |
| `GET`    | `/validate-email` | Retrieve a todo by ID |





## License

This project is licensed under the [MIT License](https://opensource.org/license/MIT).