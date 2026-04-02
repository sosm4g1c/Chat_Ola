import express from 'express';
import dotenv from 'dotenv';
import authRoute from './routes/authRoute.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// middleware
app.use(express.json());


// routes
app.use('/api/auth', authRoute);



// start server
app.listen(PORT, async () => {
    console.log(`🚀 Server chạy ở http://localhost:${PORT}`);
});
