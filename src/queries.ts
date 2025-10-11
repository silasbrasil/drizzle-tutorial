import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { usersTable, SelectUser } from './db/schema';
import { gt } from 'drizzle-orm';


export async function listUsers(db: NodePgDatabase): Promise<SelectUser[]> {
  return await db
    .select()
    .from(usersTable)
    .limit(10);
}


// https://orm.drizzle.team/docs/select#iterator [WIP for Postgres]
export async function* listAllUsersWihLimitAndOffset(db: NodePgDatabase): AsyncGenerator<SelectUser[]> {
  let offset = 0;
  const limit = 100;

  while (true) {
    const users = await db
      .select()
      .from(usersTable)
      .limit(limit)
      .offset(offset);

    if (users.length < 100) {
      break;
    }

    yield users;
    offset += limit;
  }
}

export async function* listAllUsersWithKeysetPagination(db: NodePgDatabase): AsyncGenerator<SelectUser[]> {
  let lastId = 0;
  const limit = 100;
  
  while (true) {
    const users = await db
      .select()
      .from(usersTable)
      .where(gt(usersTable.id, lastId))
      .limit(limit)
      .orderBy(usersTable.id);

    if (users.length < limit) {
      break;
    }

    yield users;
    lastId = users[users.length - 1].id;
  }
}
