import { database } from './database';
import AccessCode from './AccessCode';

export const seedDatabase = async () => {
  // Whitelist is now stored in AsyncStorage — nothing to seed here
  console.log('✅ Database ready!');
};

export const seedAccessCode = async (code: string) => {
  const accessCodesCollection = database.get<AccessCode>('access_codes');
  const existing = await accessCodesCollection.query().fetchCount();

  if (existing === 0) {
    await database.write(async () => {
      await accessCodesCollection.create((record) => {
        record.code = code;
      });
    });
    console.log('✅ Access code seeded!');
  }
};

export const seedDevConfig = async () => {
  // Dev config is now stored in AsyncStorage via whitelistStore.saveDevConfig()
  // Nothing to seed here
  console.log('✅ Dev config skipped — using AsyncStorage');
};