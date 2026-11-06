import transactionRouter from './../routes/TransactionRoutes.js'
import analyticsRouter from './../routes/AnalyticsRoutes.js';
import check_transaction from '../middleware/check_transaction.js';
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



app.listen(PORT, () => {
  console.log(`Server is running ${PORT}`)
})