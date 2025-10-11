import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { usersTable } from './db/schema';
import { listAllUsersWithKeysetPagination } from './queries';
  
const db = drizzle(process.env.DATABASE_URL!);

async function main() {
  // await seed(db);

  const usersCount = await db.$count(usersTable);
  console.log('Total Users:', usersCount);

  for await (const usersBatch of listAllUsersWithKeysetPagination(db)) {
    console.log('Batch of Users:', usersBatch);
  }

  // const users = await listUsers(db);
  // console.log('First 10 Users:', users);
}

main();