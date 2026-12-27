import transactionRouter from './../routes/TransactionRoutes.js'
import analyticsRouter from './../routes/AnalyticsRoutes.js';
import savingsRoutes from './../routes/SavingsRoutes.js';
import budgetRoutes from '../routes/BudgetRoutes.js';
import { __dirname, __filename } from '../config.js'
import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const loggingMiddleware = (req, res, next) => {
  console.log(`${req.method} - ${req.url}`);
  next();
}



app.use(loggingMiddleware);
app.use('/api/transactions', transactionRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/budget', budgetRoutes);
app.use('/api/savings', savingsRoutes);

app.use((req, res, next) => {
  res.status(404).sendFile(__dirname + '/public/404.html');
});

export default app;

const currentFile = fileURLToPath(import.meta.url);
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(currentFile)) {
  app.listen(PORT, () => {
    console.log(`Server is running ${PORT}`)
  });
}