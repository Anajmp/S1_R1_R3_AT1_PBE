import express from 'express';
import cors from 'cors';
import ProdutosRoutes from './routes/ProductRoutes.js'
import CategoryRoutes from './routes/CategoryRoutes.js'
import errorHandler from './middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use("/product", ProdutosRoutes);
app.use("/category", CategoryRoutes);
app.use(errorHandler);

export default app;