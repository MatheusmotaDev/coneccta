import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'path';

// Import Routes (Serão importadas aqui em breve)
import userRoutes from './modules/users/user.routes';
import projectRoutes from './modules/projects/project.routes';
import stageRoutes from './modules/stages/stage.routes';
import taskRoutes from './modules/tasks/task.routes';
import deliverableRoutes from './modules/deliverables/deliverable.routes';

const app = express();

app.use(cors());
app.use(express.json());

// Documentação Swagger
try {
  const swaggerDocument = YAML.load(path.join(__dirname, '../swagger.yaml'));
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
} catch (e) {
  console.log('Swagger document não encontrado, verifique swagger.yaml');
}

// Redireciona a raiz direto para a documentação para facilitar
app.get('/', (req, res) => {
  res.redirect('/api-docs');
});

// Registro de Rotas
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/stages', stageRoutes);
app.use('/api/v1/tasks', taskRoutes);
app.use('/api/v1/deliverables', deliverableRoutes);

// Error Handler Global
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    error: true,
    message: err.message || 'Internal Server Error',
    details: err.details || null
  });
});

export default app;
