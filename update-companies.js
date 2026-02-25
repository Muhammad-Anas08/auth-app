const { MongoClient } = require('mongodb');

async function renameUserObjectIdToUserId() {
  const uri = 'mongodb://localhost:27017/nest';
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db('nest');
    
    const result = await db.collection('companies').updateMany(
      { userObjectId: { $exists: true } },
      [
        { $set: { user_id: '$userObjectId' } },
        { $unset: 'userObjectId' }
      ]
    );
    
    console.log(`✅ Updated ${result.modifiedCount} companies: userObjectId → user_id`);
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
  }
}

renameUserObjectIdToUserId();
