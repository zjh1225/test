import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import messageRouter from './routes/message';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/message', messageRouter);

// 健康检查
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
