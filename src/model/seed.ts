import { database } from './database';
import Student from './Student';
import AccessCode from './AccessCode';
import DevConfig from './DevConfig';

export const seedDatabase = async () => {
  const studentsCollection = database.get<Student>('whitelist');

  // 1. Get current count
  const count = await studentsCollection.query().fetchCount();
  
  if (count === 0) {
    console.log("Empty database detected. Seeding initial data...");

    await database.write(async () => {
      await studentsCollection.create((s) => {
        s.studentId = '2022-107908';
        s.fullName = 'Justin R. Cristal';
        s.status = 'Active';
        s.cardUid = 'CF266CE8';
      });

      await studentsCollection.create((s) => {
        s.studentId = '2021-01312020';
        s.fullName = 'Juana A. Smith';    
        s.status = 'Active';
      });

      await studentsCollection.create((s) => {
        s.studentId = '2022-99999999';
        s.fullName = 'Expired User Test';
        s.status = 'Expired';
      });
    });
    
    console.log("✅ Seeding complete!");
  }

  // 2. Debug Log: Show what is inside the DB now
  const allStudents = await studentsCollection.query().fetch();
  console.log(`--- 🍉 DATABASE PEEK (${allStudents.length} Students) ---`);
  allStudents.forEach(s => {
    console.log(`> [${s.studentId}] ${s.fullName} - ${s.status}`);
  });
  console.log("------------------------------------------");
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
  const devConfigCollection = database.get<DevConfig>('dev_configs');
  const existing = await devConfigCollection.query().fetchCount();

  if (existing === 0) {
    await database.write(async () => {
      await devConfigCollection.create((record) => {
        record.server = '192.168.1.1';     
        record.port = '8081';             
        record.terminalCode = 'USM001';  
      });
    });
    console.log('✅ Dev config seeded!');
  }
};

