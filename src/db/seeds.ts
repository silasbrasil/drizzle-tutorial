import 'dotenv/config';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { usersTable } from './schema';
import { faker } from '@faker-js/faker';


export async function seed(db: NodePgDatabase) {
  await db.delete(usersTable);

  for (let i = 0; i < 10_000; i++) {
    const user: typeof usersTable.$inferInsert = {
      name: faker.person.firstName(),
      age: faker.number.int({ min: 10, max: 99 }),
      email: faker.internet.email(),
    };

    await db.insert(usersTable).values(user);
  }

  console.log('Seeded 1000 users');
}