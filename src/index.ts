import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { seed } from './db/seeds';
import { listUsers } from './queries';
  
const db = drizzle(process.env.DATABASE_URL!);

async function main() {
  await seed(db);

  const users = await listUsers(db);
  console.log('Users:', users);
}

main();