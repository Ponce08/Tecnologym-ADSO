import 'reflect-metadata';
import express = require('express');
import cors = require('cors');
import helmet from 'helmet';
import morgan = require('morgan');
import dotenv = require('dotenv');
import swaggerUi = require('swagger-ui-express');
import swaggerSpec from './infrastructure/config/swagger';
import { errorMiddleware } from './presentation/middlewares/error.middleware';
import appRoutes from './presentation/routes/AppRoutes';

// Cargar las variables de entorno
dotenv.config();

// Crear la aplicación de Express
const app = express();

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// *Middlewares Globales
// Permite recibir peticiones desde otros dominios
app.use(cors());

// Agrega cabeceras de seguridad
app.use(helmet());

// Muestra información de las peticiones en consola
app.use(morgan('dev'));

// Permite recibir datos en formato JSON
app.use(express.json());

// Permite recibir datos desde formularios
app.use(express.urlencoded({ extended: true }));

// Route
app.use('/api', appRoutes);

// Middleware centralizado de errores
app.use(errorMiddleware);

// Exportar la aplicación
export default app;
