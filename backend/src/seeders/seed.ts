import { DataSource } from 'typeorm';
import { User, Task } from '../entities';
import { DatabaseSeeder } from './database.seeder';

const dataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_DATABASE || 'task_scheduler',
  entities: [User, Task],
  synchronize: true,
});

async function runSeeder() {
  try {
    await dataSource.initialize();
    console.log('Database connection established');

    const seeder = new DatabaseSeeder(dataSource);
    await seeder.seed();

    console.log('Database seeding completed');
  } catch (error) {
    console.error('Error during seeding:', error);
  } finally {
    await dataSource.destroy();
  }
}

runSeeder();

