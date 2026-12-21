// 一次性建库脚本：node --env-file=.env scripts/create-database.mjs
// 建表交给 TypeORM 的 synchronize，这里只保证库存在。
import { Client } from 'pg';

const database = process.env.DB_NAME ?? 'nest-demo';

// 先连默认的 postgres 维护库，才能 CREATE DATABASE
const client = new Client({
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  user: process.env.DB_USER ?? 'postgres',
  password: process.env.DB_PASSWORD ?? '',
  database: 'postgres',
});

await client.connect();

const { rowCount } = await client.query(
  'SELECT 1 FROM pg_database WHERE datname = $1',
  [database],
);

if (rowCount) {
  console.log(`数据库已存在: ${database}`);
} else {
  await client.query(`CREATE DATABASE "${database}" ENCODING 'UTF8'`);
  console.log(`数据库已创建: ${database}`);
}

await client.end();
