import AsyncStorage from '@react-native-async-storage/async-storage';
import { database } from '../model/database';
import Whitelist from '../model/Whitelist';
import { WhitelistItem, FormattedLog } from './api.service';
import { Q } from '@nozbe/watermelondb';

const DELETED_WHITELIST_KEY = '_ionickv_deleted_whitelist';
const OFFLINE_LOGS_KEY = '_ionickv_offline_logs';

// ─── Whitelist (WatermelonDB) ────────────────────────────

const getWhitelistAsArray = async (): Promise<WhitelistItem[]> => {
  const collection = database.get<Whitelist>('whitelist');
  const records = await collection.query().fetch();
  return records.map(r => ({
    card_Serial: r.cardSerial,
    iD_Number: r.idNumber,
    expiry_Date: r.expiryDate,
    dS_Action: r.dsAction as 'A' | 'U' | 'D',
    dataSync_ID: r.dataSyncId,
    error: null,
  }));
};

const processAndStoreWhitelistUpdates = async (
  items: WhitelistItem[]
): Promise<{ deletedItems: WhitelistItem[]; failedCount: number }> => {
  const collection = database.get<Whitelist>('whitelist');
  const deletedItems: WhitelistItem[] = [];
  let failedCount = 0;
  let duplicateCount = 0;

  // Load current whitelist as a map for fast lookup
  const existing = await collection.query().fetch();
  const existingMap: Record<string, Whitelist> = {};
  for (const r of existing) {
    existingMap[r.cardSerial] = r;
  }

  const toCreate: WhitelistItem[] = [];
  const toUpdate: { record: Whitelist; item: WhitelistItem }[] = [];
  const toDelete: Whitelist[] = [];
  const deletedWhitelistItems: WhitelistItem[] = [];

  for (const item of items) {
    if (item.error !== null && item.error !== undefined && item.error !== '') {
      failedCount++;
      console.warn(`Error item — card: ${item.card_Serial}, error: ${item.error}`);
      continue;
    }

    switch (item.dS_Action) {
      case 'A':
        if (existingMap[item.card_Serial]) {
          failedCount++;
          duplicateCount++;
          console.warn(`Duplicate A action — card already exists: ${item.card_Serial}`);
        } else {
          toCreate.push(item);
        }
        break;
      case 'U':
        if (existingMap[item.card_Serial]) {
          toUpdate.push({ record: existingMap[item.card_Serial], item });
        } else {
          toCreate.push(item); // If not found, create it
        }
        break;
      case 'D':
        if (existingMap[item.card_Serial]) {
          toDelete.push(existingMap[item.card_Serial]);
        }
        deletedWhitelistItems.push(item);
        deletedItems.push(item);
        failedCount++;
        break;
    }
  }

  console.log(`=== FAILED BREAKDOWN ===`);
  console.log(`Duplicates: ${duplicateCount}`);
  console.log(`Errors (error !== null): ${failedCount - duplicateCount - deletedItems.length}`);
  console.log(`Total Failed: ${failedCount}`);
  console.log(`========================`);

  // Batch write to WatermelonDB
  await database.write(async () => {
    // Create new records
    for (const item of toCreate) {
      await collection.create(r => {
        r.cardSerial = item.card_Serial;
        r.idNumber = item.iD_Number;
        r.expiryDate = item.expiry_Date;
        r.dsAction = item.dS_Action;
        r.dataSyncId = item.dataSync_ID;
      });
    }

    // Update existing records
    for (const { record, item } of toUpdate) {
      await record.update(r => {
        r.idNumber = item.iD_Number;
        r.expiryDate = item.expiry_Date;
        r.dsAction = item.dS_Action;
        r.dataSyncId = item.dataSync_ID;
      });
    }

    // Delete records
    for (const record of toDelete) {
      await record.markAsDeleted();
    }
  });

  // Save deleted items to AsyncStorage for reference
  if (deletedWhitelistItems.length > 0) {
    await AsyncStorage.setItem(
      DELETED_WHITELIST_KEY,
      JSON.stringify(deletedWhitelistItems)
    );
  }

  return { deletedItems, failedCount };
};

const clearDeletedWhitelist = async () => {
  await AsyncStorage.removeItem(DELETED_WHITELIST_KEY);
};

// ─── Offline Logs (AsyncStorage) ─────────────────────────

const getFormattedOfflineLogs = async (): Promise<FormattedLog[]> => {
  const raw = await AsyncStorage.getItem(OFFLINE_LOGS_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveOfflineLog = async (log: FormattedLog) => {
  const logs = await getFormattedOfflineLogs();
  logs.push(log);
  await AsyncStorage.setItem(OFFLINE_LOGS_KEY, JSON.stringify(logs));
};

const clearFormattedOfflineLogs = async () => {
  await AsyncStorage.removeItem(OFFLINE_LOGS_KEY);
};

// ─── Dev Config (AsyncStorage) ───────────────────────────

const saveDevConfig = async (server: string, terminalCode: string, port?: string) => {
  await AsyncStorage.setItem('server', server);
  await AsyncStorage.setItem('terminalCode', terminalCode);
  if (port) await AsyncStorage.setItem('port', port);
};

const getDevConfig = async (): Promise<{ server: string; terminalCode: string; port: string }> => {
  const server = await AsyncStorage.getItem('server') ?? '';
  const terminalCode = await AsyncStorage.getItem('terminalCode') ?? '';
  const port = await AsyncStorage.getItem('port') ?? '';
  return { server, terminalCode, port };
};

export const whitelistStore = {
  getWhitelistAsArray,
  processAndStoreWhitelistUpdates,
  clearDeletedWhitelist,
  getFormattedOfflineLogs,
  saveOfflineLog,
  clearFormattedOfflineLogs,
  saveDevConfig,
  getDevConfig,
};