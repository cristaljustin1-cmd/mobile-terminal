import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, Image,
  Modal, FlatList, BackHandler
} from 'react-native';
import { styles } from '../styles/whitelist';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppHeader from '../components/AppHeader';
import { whitelistStore } from '../services/whitelist-store.service';
import apiService, { WhitelistItem } from '../services/api.service';

type WhitelistStatus = 'IDLE' | 'LOADING' | 'SYNCING' | 'SUCCESS' | 'FAILED';

interface WhitelistRecord {
  idNumber: string;
  expirationDate: Date;
}

interface SyncResult {
  synced: number;
  success: number;
  failed: number;
  total: number;
}

interface Props { onBack: () => void; }

const WhitelistScreen = ({ onBack }: Props) => {
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState<WhitelistStatus>('IDLE');
  const [allRecords, setAllRecords] = useState<WhitelistRecord[]>([]);
  const [displayRecords, setDisplayRecords] = useState<WhitelistRecord[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [syncResult, setSyncResult] = useState<SyncResult | null>(null);

  useEffect(() => {
    const backAction = () => { onBack(); return true; };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [onBack]);

  useEffect(() => {
    loadFromStorage();
  }, []);

  const mapToRecord = (item: WhitelistItem): WhitelistRecord => ({
    idNumber: item.iD_Number,
    expirationDate: new Date(item.expiry_Date),
  });

  const loadFromStorage = async () => {
    setStatus('LOADING');
    const items = await whitelistStore.getWhitelistAsArray();
    const records = items.map(mapToRecord);
    setAllRecords(records);
    setDisplayRecords(records);
    setStatus('IDLE');
  };

  const onSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      setDisplayRecords(allRecords);
    } else {
      const filtered = allRecords.filter(r =>
        r.idNumber.toLowerCase().includes(query)
      );
      setDisplayRecords(filtered);
    }
  };

  const onLoadAll = async () => {
    setSearchQuery('');
    await loadFromStorage();
  };

  const isExpired = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handleUpdate = async () => {
    setStatus('SYNCING');
    setSyncResult(null);

    try {
      const { server, terminalCode } = await whitelistStore.getDevConfig();
      const response = await apiService.getWhitelistUpdate(server, terminalCode);

      if (response.data && Array.isArray(response.data.responseData)) {
        const rawData: WhitelistItem[] = response.data.responseData;
        const actualReceivedCount = rawData.length;

        const { deletedItems, failedCount } =
          await whitelistStore.processAndStoreWhitelistUpdates(rawData);

        // Reload storage to get true total
        const updatedItems = await whitelistStore.getWhitelistAsArray();
        const updatedRecords = updatedItems.map(mapToRecord);
        setAllRecords(updatedRecords);
        setDisplayRecords(updatedRecords);
        const trueTotal = updatedRecords.length;

        // Report all IDs to server to advance batch
        const allIds = rawData.map(item => item.dataSync_ID).join(',');
        await apiService.deleteSyncedWhitelist(server, terminalCode, allIds);

        if (deletedItems.length > 0) {
          await whitelistStore.clearDeletedWhitelist();
        }

        setSyncResult({
          synced: actualReceivedCount,
          success: actualReceivedCount - failedCount,
          failed: failedCount,
          total: trueTotal,
        });
        setStatus('SUCCESS');
      } else {
        setStatus('FAILED');
      }
    } catch (err) {
      console.error('Sync error:', err);
      setStatus('FAILED');
    }
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <AppHeader />

      <View style={styles.content}>
        <Text style={styles.title}>Whitelist</Text>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="ID Number"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={onSearch}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <TouchableOpacity style={styles.searchBtn} onPress={onSearch}>
            <Text style={{ color: 'white' }}>🔍 Search</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listArea}>
          {displayRecords.length === 0 ? (
            <>
              <Image source={require('../assets/empty_list.png')} style={{ width: 100, height: 100 }} />
              <Text style={{ color: '#000000', marginTop: 10, fontSize: 16 }}>No whitelist records.</Text>
            </>
          ) : (
            <FlatList
              data={displayRecords}
              keyExtractor={(item, index) => `${item.idNumber}-${index}`}
              renderItem={({ item }) => (
                <View style={{
                  padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee',
                  flexDirection: 'row', justifyContent: 'space-between'
                }}>
                  <Text style={{ color: '#000', fontSize: 14 }}>{item.idNumber}</Text>
                  <Text style={{ color: isExpired(item.expirationDate) ? 'red' : 'green', fontSize: 12 }}>
                    {isExpired(item.expirationDate) ? 'Expired' : 'Active'}
                  </Text>
                </View>
              )}
            />
          )}
        </View>

        {/* Record count */}
        <Text style={{ textAlign: 'center', color: '#666', marginTop: 8, fontSize: 12 }}>
          Records: {displayRecords.length}
        </Text>

        <View style={styles.footerRow}>
          <TouchableOpacity onPress={onLoadAll}>
            <Text style={{ color: '#666' }}>LOAD ALL</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
            <Text style={{ color: 'white', fontWeight: 'bold' }}>UPDATE LIST</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Status Modal */}
      <Modal transparent visible={status !== 'IDLE'} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>

            {status === 'LOADING' && (
              <>
                <Image source={require('../assets/loading_icon.png')} style={styles.iconLg} />
                <Text style={[styles.modalTitle, { marginTop: 20 }]}>Loading...</Text>
                <Text style={styles.modalSub}>Please standby</Text>
              </>
            )}

            {status === 'SYNCING' && (
              <>
                <Image source={require('../assets/sync_icon.png')} style={styles.iconLg} />
                <Text style={styles.modalTitle}>Syncing with server...</Text>
                <Text style={styles.modalSub}>Getting whitelist data</Text>
                <TouchableOpacity onPress={() => setStatus('IDLE')}>
                  <Text style={{ color: 'red' }}>Cancel</Text>
                </TouchableOpacity>
              </>
            )}

            {status === 'SUCCESS' && syncResult && (
              <>
                <Image source={require('../assets/success_icon.png')} style={styles.iconLg} />
                <Text style={styles.modalTitle}>Sync Successful</Text>
                <Text style={styles.modalSub}>
                  Synced: {syncResult.synced}{'\n'}
                  Success: {syncResult.success}{'\n'}
                  Failed: {syncResult.failed}{'\n'}
                  Total: {syncResult.total}
                </Text>
                <TouchableOpacity style={styles.closeBtn} onPress={() => setStatus('IDLE')}>
                  <Text style={{ color: 'white', fontWeight: 'bold' }}>Close</Text>
                </TouchableOpacity>
              </>
            )}

            {status === 'FAILED' && (
              <>
                <Image source={require('../assets/failed_icon.png')} style={styles.iconLg} />
                <Text style={[styles.modalTitle, { color: 'red' }]}>Sync Failed</Text>
                <Text style={styles.modalSub}>Please try again</Text>
                <TouchableOpacity style={styles.closeBtn} onPress={() => setStatus('IDLE')}>
                  <Text style={{ color: 'white', fontWeight: 'bold' }}>Close</Text>
                </TouchableOpacity>
              </>
            )}

          </View>
        </View>
      </Modal>
    </View>
  );
};

export default WhitelistScreen;