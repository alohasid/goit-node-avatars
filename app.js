import 'dotenv/config';
import express from "express";
import morgan from "morgan";
import cors from "cors";
import db from './models/index.js';
import authRouter from './routes/auth.js';
import path from 'path';
const __dirname = path.resolve();

import contactsRouter from "./routes/contactsRouter.js";

db.sequelize.authenticate()
    .then(() => console.log('Database connection successful'))
    .catch(err => {
      console.error('Database connection error:', err);
      process.exit(1);
    });

const app = express();

app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', authRouter);
app.use('/api/contacts', contactsRouter);

app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  const { status = 500, message = "Server error" } = err;
  res.status(status).json({ message });
});

app.listen(3000, () => {
  console.log("Server is running. Use our API on port: 3000");
});
