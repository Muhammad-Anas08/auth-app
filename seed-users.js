const { MongoClient } = require('mongodb');
const { faker } = require('@faker-js/faker');

async function seedUsers() {
  const uri = 'mongodb://localhost:27017/nest';  // Your DB URI from app.module.ts
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('nest');
    const collection = db.collection('companies');  // Adjust if your collection name differs

    const users = [];
    for (let i = 0; i < 10; i++) {
      users.push({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        role: faker.helpers.arrayElement(['user', 'admin', 'moderator']),
        createdAt: faker.date.past({ years: 1 }),
        isActive: true
      });
    }

    const result = await collection.insertMany(users);
    console.log(`✅ Seeded ${result.insertedCount} users!`);
    console.log('Sample:', users.slice(0, 2));
  } catch (error) {
    console.error('❌ Seed error:', error);
  } finally {
    await client.close();
  }
}

seedUsers();
