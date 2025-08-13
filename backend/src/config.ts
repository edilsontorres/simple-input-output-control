import path from "path";

const rootPath = path.join(__dirname, '..');
const productionPath = process.env.DATABASE_PATH;
const developmentPath = path.join(rootPath, 'db-dev.sqlite');

export const DATABASE_PATH = productionPath || developmentPath;

console.log(`[Config]: Usando o banco de dados em: ${DATABASE_PATH}`);