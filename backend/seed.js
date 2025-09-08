const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/benefits';

const sampleBenefits = [
    {
        tenantId: 'acme-corp',
        code: 'HEALTH_PREMIUM',
        title: 'Premium Health Insurance',
        description: 'Comprehensive health coverage with dental and vision',
        netCost: 250.00,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        tenantId: 'acme-corp',
        code: 'GYM_MEMBERSHIP',
        title: 'Gym Membership',
        description: 'Access to local gym facilities and fitness classes',
        netCost: 45.00,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        tenantId: 'acme-corp',
        code: 'TRANSIT_PASS',
        title: 'Public Transit Pass',
        description: 'Monthly public transportation pass',
        netCost: 120.00,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        tenantId: 'beta-inc',
        code: 'HEALTH_BASIC',
        title: 'Basic Health Insurance',
        description: 'Essential health coverage',
        netCost: 180.00,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        tenantId: 'beta-inc',
        code: 'LUNCH_VOUCHERS',
        title: 'Lunch Vouchers',
        description: 'Daily meal allowance vouchers',
        netCost: 8.50,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
    {
        tenantId: 'beta-inc',
        code: 'REMOTE_SETUP',
        title: 'Remote Work Setup',
        description: 'Home office equipment and internet allowance',
        netCost: 75.00,
        createdAt: new Date(),
        updatedAt: new Date(),
    },
];

async function seedDatabase() {
    let client;
    
    try {
        console.log('🌱 Connecting to MongoDB...');
        client = new MongoClient(MONGODB_URI);
        await client.connect();
        
        const db = client.db();
        
        // Clear existing data
        console.log('🧹 Clearing existing data...');
        await db.collection('benefits').deleteMany({});
        await db.collection('choices').deleteMany({});
        
        // Insert sample benefits
        console.log('📝 Inserting sample benefits...');
        await db.collection('benefits').insertMany(sampleBenefits);
        
        // Create indexes
        console.log('🔍 Creating indexes...');
        await db.collection('benefits').createIndex({ tenantId: 1, code: 1 }, { unique: true });
        await db.collection('choices').createIndex({ tenantId: 1, userId: 1, benefitCode: 1 });
        await db.collection('choices').createIndex({ tenantId: 1, idempotencyKey: 1 }, { unique: true, sparse: true });
        
        console.log('✅ Database seeded successfully!');
        console.log(`📊 Inserted ${sampleBenefits.length} benefits`);
        console.log('🏢 Tenants: acme-corp, beta-inc');
        
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    } finally {
        if (client) {
            await client.close();
        }
    }
}

// Run if called directly
if (require.main === module) {
    seedDatabase();
}

module.exports = { seedDatabase };