import { DataSource } from 'typeorm';
import { User, UserRole } from '../entities';
import * as bcrypt from 'bcryptjs';

export class DatabaseSeeder {
  constructor(private dataSource: DataSource) {}

  async seed() {
    await this.seedUsers();
  }

  private async seedUsers() {
    const userRepository = this.dataSource.getRepository(User);

    // Check if admin user already exists
    const existingAdmin = await userRepository.findOne({
      where: { email: 'admin@taskmanager.com' }
    });

    if (!existingAdmin) {
      const adminUser = userRepository.create({
        email: 'admin@taskmanager.com',
        password: await bcrypt.hash('admin123', 10),
        firstName: 'Admin',
        lastName: 'User',
        role: UserRole.ADMIN,
        isAvailable: true,
      });
      await userRepository.save(adminUser);
      console.log('Admin user created');
    }

    // Create sample users
    const sampleUsers = [
      {
        email: 'manager@taskmanager.com',
        password: await bcrypt.hash('manager123', 10),
        firstName: 'John',
        lastName: 'Manager',
        role: UserRole.MANAGER,
        isAvailable: true,
      },
      {
        email: 'user1@taskmanager.com',
        password: await bcrypt.hash('user123', 10),
        firstName: 'Alice',
        lastName: 'Johnson',
        role: UserRole.USER,
        isAvailable: true,
      },
      {
        email: 'user2@taskmanager.com',
        password: await bcrypt.hash('user123', 10),
        firstName: 'Bob',
        lastName: 'Smith',
        role: UserRole.USER,
        isAvailable: false,
      },
      {
        email: 'user3@taskmanager.com',
        password: await bcrypt.hash('user123', 10),
        firstName: 'Carol',
        lastName: 'Davis',
        role: UserRole.USER,
        isAvailable: true,
      },
    ];

    for (const userData of sampleUsers) {
      const existingUser = await userRepository.findOne({
        where: { email: userData.email }
      });

      if (!existingUser) {
        const user = userRepository.create(userData);
        await userRepository.save(user);
        console.log(`User ${userData.email} created`);
      }
    }
  }
}

