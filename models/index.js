import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { Sequelize, DataTypes } from 'sequelize';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const basename = path.basename(__filename);

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
  logging: false,
});

const db = {};

const files = await fs.readdir(__dirname);

for (const file of files) {
  if (
      file.indexOf('.') === 0 ||
      file === basename ||
      file.slice(-3) !== '.js' ||
      file.indexOf('.test.js') !== -1
  ) {
    continue;
  }

  const modelPath = path.join(__dirname, file);
  const module = await import(modelPath);
  const model = module.default(sequelize, DataTypes);

  db[model.name] = model;
}

Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;