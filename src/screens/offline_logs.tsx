import React, { useState, useEffect } from 'react';
import {
  View, Text, Image, TouchableOpacity,
  Modal, FlatList, BackHandler
} from 'react-native';
import { styles } from '../styles/offline_logs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppHeader from '../components/AppHeader';
import { whitelistStore } from '../services/whitelist-store.service';
import apiService, { FormattedLog } from '../services/api.service';

type UploadStatus = 'IDLE' | 'UPLOADING' | 'SUCCESS' | 'FAILED';

interface DisplayLog {
  cardSerial: string;
  timestamp: Date;
  terminal: string;
  logStatus: string;
}

interface Props { onBack: () => void; }

const OfflineLogsScreen = ({ onBack }: Props) => {
  const [status, setStatus] = useState<UploadStatus>('IDLE');
  const [logs, setLogs] = useState<DisplayLog[]>([]);
  const [uploadedCount, setUploadedCount] = useState(0);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  useEffect(() => {
    loadLogs();
  }, []);

  const parseFldMsg = (fld_msg: string): DisplayLog => {
    const parts = fld_msg.split(' ');
    const cardSerial = parts[0];
    const dataString = parts[1];

    const timestampStr = dataString.substring(0, 14);
    const statusCode = dataString.slice(-4);
    const terminal = dataString.substring(14, dataString.length - 4);

    const year = parseInt(timestampStr.substring(0, 4), 10);
    const month = parseInt(timestampStr.substring(4, 6), 10) - 1;
    const day = parseInt(timestampStr.substring(6, 8), 10);
    const hours = parseInt(timestampStr.substring(8, 10), 10);
    const minutes = parseInt(timestampStr.substring(10, 12), 10);
    const seconds = parseInt(timestampStr.substring(12, 14), 10);
    const timestamp = new Date(year, month, day, hours, minutes, seconds);

    let logStatus = 'Unknown';
    switch (statusCode) {
      case '0001': logStatus = 'Login'; break;
      case '0000': logStatus = 'Logout'; break;
      case '0107': logStatus = 'Not in Whitelist'; break;
    }

    return { cardSerial, timestamp, terminal, logStatus };
  };

  const loadLogs = async () => {
    const rawLogs: FormattedLog[] = await whitelistStore.getFormattedOfflineLogs();
    const parsed = rawLogs.map(log => parseFldMsg(log.fld_msg));
    setLogs(parsed);
  };

  const handleUpload = async () => {
    if (logs.length === 0) return;

    setStatus('UPLOADING');
    const count = logs.length;

    try {
      const { server } = await whitelistStore.getDevConfig();
      const rawLogs = await whitelistStore.getFormattedOfflineLogs();
      const response = await apiService.uploadOfflineLogs(server, '', rawLogs);

      if (response.data && response.data.responseCode === '0000') {
        await whitelistStore.clearFormattedOfflineLogs();
        setLogs([]);
        setUploadedCount(count);
        setStatus('SUCCESS');
      } else {
        setStatus('FAILED');
      }
    } catch (err) {
      console.error('Upload error:', err);
      setStatus('FAILED');
    }
  };

  const formatDate = (date: Date) =>
    `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <AppHeader />

      <View style={styles.content}>
        <Text style={styles.title}>Offline Logs</Text>

        <View style={styles.listContainer}>
          {logs.length === 0 ? (
            <View style={styles.emptyArea}>
              <Image source={require('../assets/empty_list.png')} style={styles.emptyIcon} />
              <Text style={styles.emptyText}>No offline logs</Text>
            </View>
          ) : (
            <>
              <FlatList
                data={logs}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => (
                  <View style={styles.logItem}>
                    <Text style={styles.logText}>
                      <Text style={{ fontWeight: 'bold' }}>Card:</Text> {item.cardSerial}
                    </Text>
                    <Text style={styles.logText}>
                      <Text style={{ fontWeight: 'bold' }}>Timestamp:</Text> {formatDate(item.timestamp)}
                    </Text>
                    <Text style={styles.logText}>
                      <Text style={{ fontWeight: 'bold' }}>Terminal:</Text> {item.terminal}
                    </Text>
                    <Text style={styles.logText}>
                      <Text style={{ fontWeight: 'bold' }}>Log Status:</Text> {item.logStatus}
                    </Text>
                  </View>
                )}
              />
              <View style={styles.recordCountBar}>
                <Text style={styles.recordCountText}>
                  Records: {logs.length} (ready for uploading)
                </Text>
              </View>
            </>
          )}
        </View>

        <TouchableOpacity
          style={[styles.uploadBtn, logs.length === 0 && styles.uploadBtnDisabled]}
          onPress={handleUpload}
          disabled={logs.length === 0}
        >
          <Text style={styles.uploadBtnText}>UPLOAD</Text>
        </TouchableOpacity>
      </View>

      {/* Upload Modal */}
      <Modal transparent visible={status !== 'IDLE'} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>

            {status === 'UPLOADING' && (
              <>
                <Image source={require('../assets/sync_icon.png')} style={styles.iconLg} />
                <Text style={styles.modalTitle}>Uploading...</Text>
                <Text style={styles.modalSub}>The records are being uploaded</Text>
                <TouchableOpacity onPress={() => setStatus('IDLE')}>
                  <Text style={{ color: '#999' }}>Cancel</Text>
                </TouchableOpacity>
              </>
            )}

            {status === 'SUCCESS' && (
              <>
                <Image source={require('../assets/success_icon.png')} style={styles.iconLg} />
                <Text style={styles.modalTitle}>Upload Successful</Text>
                <Text style={[styles.modalSub, { color: '#B8285C', fontWeight: 'bold' }]}>
                  {uploadedCount} records uploaded
                </Text>
                <TouchableOpacity style={styles.closeBtn} onPress={() => setStatus('IDLE')}>
                  <Text style={{ color: 'white', fontWeight: 'bold' }}>Close</Text>
                </TouchableOpacity>
              </>
            )}

            {status === 'FAILED' && (
              <>
                <Image source={require('../assets/failed_icon.png')} style={styles.iconLg} />
                <Text style={styles.modalTitle}>Upload Failed</Text>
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

export default OfflineLogsScreen;