// lib/db.js - MongoDB Connection Handler
import { MongoClient } from 'mongodb';

let client;
let db;

const MONGO_URL = process.env.MONGO_URL;
const DB_NAME = process.env.DB_NAME;

if (!MONGO_URL) {
    throw new Error('MONGO_URL environment variable is not defined');
}

if (!DB_NAME) {
    throw new Error('DB_NAME environment variable is not defined');
}

async function connectToMongo() {
    try {
        if (!client) {
            client = new MongoClient(MONGO_URL, {
                maxPoolSize: 10,
                minPoolSize: 5,
                serverSelectionTimeoutMS: 5000,
            });

            await client.connect();
            console.log('✅ Connected to MongoDB');

            db = client.db(DB_NAME);
        }

        return db;
    } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        throw error;
    }
}

// Get database instance (connects if not already connected)
export async function getDb() {
    if (!db) {
        await connectToMongo();
    }
    return db;
}

// Close connection (for graceful shutdown)
export async function closeDb() {
    if (client) {
        await client.close();
        client = null;
        db = null;
        console.log('✅ MongoDB connection closed');
    }
}

// Collection names (centralized)
export const Collections = {
    USERS: 'users',
    FILIERES: 'filieres',
    MATIERES: 'matieres',
    RESSOURCES: 'ressources',
    PACKS: 'packs',
    COURSES: 'courses',
    PACK_PURCHASES: 'pack_purchases',
    COURSE_ENROLLMENTS: 'course_enrollments',
    FAVORITES: 'favorites',
    PAYMENTS: 'payments',
    EMAIL_VERIFICATIONS: 'email_verifications',
};

export default { getDb, closeDb, Collections };
