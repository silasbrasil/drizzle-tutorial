import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { usersTable, SelectUser } from './db/schema';


export async function listUsers(db: NodePgDatabase): Promise<SelectUser[]> {
  return await db
    .select()
    .from(usersTable)
    .limit(10);
}