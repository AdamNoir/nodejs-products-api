import express, { NextFunction, Request, Response, Router } from 'express';
import swaggerUi from 'swagger-ui-express';
import { ValidateError } from 'tsoa';
import fs from 'fs';
import path from 'path';
import { CustomError } from '../domain';

interface Options {
  port: number;
  routes: Router;
}

export class Server {
  public readonly app = express();
  private serverListener?: any;
  private readonly port: number;
  private readonly routes: Router;

  constructor(options: Options) {
    const { port, routes } = options;
    this.port = port;
    this.routes = routes;
  }

  async start() {
    //* Middlewares
    this.app.use(express.json()); // raw
    this.app.use(express.urlencoded({ extended: true })); // x-www-form-urlencoded

    //* Swagger
    const swaggerPath = path.resolve(process.cwd(), 'src/generated/swagger.json');
    const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, 'utf8'));
    this.app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

    //* Routes
    this.app.use(this.routes);

    //* Error Handler
    this.app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
      if (err instanceof ValidateError) {
        return res.status(400).json({
          error: 'Validation Failed',
          details: err.fields,
        });
      }

      if (err instanceof CustomError) {
        return res.status(err.statusCode).json({ error: err.message });
      }

      if (err instanceof Error) {
        console.error(err);
        return res.status(500).json({ error: 'Internal server error' });
      }

      return next(err);
    });

    this.serverListener = this.app.listen(this.port, () => {
      console.log(`Server running on port ${this.port}`);
    });
  }

  public close() {
    this.serverListener?.close();
  }
}
