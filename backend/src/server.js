import transactionRouter from './../routes/TransactionRoutes.js'
import analyticsRouter from './../routes/AnalyticsRoutes.js';
import check_transaction from '../middleware/check_transaction.js';
import BudgetAndGoalsRoutes from '../routes/BudgetAndGoalsRoutes.js';
import { __dirname, __filename } from '../config.js'
import express from 'express';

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
app.use('/api/goals', BudgetAndGoalsRoutes);

app.use((req, res, next) => {
  res.status(404).sendFile(__dirname + '/public/404.html');
});



app.listen(PORT, () => {
  console.log(`Server is running ${PORT}`)
})