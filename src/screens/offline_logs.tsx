import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Modal, ScrollView, BackHandler } from 'react-native';
import { styles } from '../styles/offline_logs';
import { SafeAreaInsetsContext, useSafeAreaInsets } from 'react-native-safe-area-context';

type UploadStatus = 'IDLE' | 'UPLOADING' | 'SUCCESS' | 'FAILED';

interface Props { onBack: () => void; }

const OfflineLogsScreen = ({ onBack }: Props) => {
  const [status, setStatus] = useState<UploadStatus>('IDLE');
  const [logs, setLogs] = useState<any[]>([]); 
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const handleUpload = () => {
    if (logs.length === 0) return;
    setStatus('UPLOADING');
    setTimeout(() => {
      setStatus('SUCCESS');
      setLogs([]); 
    }, 2500);
  };

  return (
    <View style={[styles.container, {paddingBottom: insets.bottom}]}>
      <View style={styles.header}>
        <Image source={require('../assets/mycampus_logo.png')} style={styles.logoHeader} />
        <Text style={styles.uniText}>UNIVERSITY OF SOUTHERN MINDANAO</Text>
      </View>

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
              <ScrollView>
                {logs.map((log, index) => (
                  <View key={index} style={styles.logItem}>
                    <Text style={styles.logText}><Text style={{fontWeight:'bold'}}>Card:</Text> [Card Serial Number]</Text>
                    <Text style={styles.logText}><Text style={{fontWeight:'bold'}}>Timestamp:</Text> [Timestamp]</Text>
                    <Text style={styles.logText}><Text style={{fontWeight:'bold'}}>Terminal:</Text> [Terminal]</Text>
                    <Text style={styles.logText}><Text style={{fontWeight:'bold'}}>Log Status:</Text> [Log]</Text>
                  </View>
                ))}
              </ScrollView>
              <View style={styles.recordCountBar}>
                <Text style={styles.recordCountText}>Records: {logs.length} (ready for uploading)</Text>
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

      {/* Upload Modals */}
      <Modal transparent visible={status !== 'IDLE'} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            {status === 'UPLOADING' && (
              <>
                <Text style={styles.modalTitle}>Uploading...</Text>
                <Text style={styles.modalSub}>The records are being uploaded</Text>
                <Image source={require('../assets/sync_icon.png')} style={styles.iconLg} />
                <TouchableOpacity onPress={() => setStatus('IDLE')}>
                  <Text style={{color: '#999'}}>Cancel</Text>
                </TouchableOpacity>
              </>
            )}

            {status === 'SUCCESS' && (
              <>
                <Text style={styles.modalTitle}>Upload successful</Text>
                <Text style={[styles.modalSub, {color: '#B8285C', fontWeight: 'bold'}]}>103 records synced</Text>
                <Image source={require('../assets/success_icon.png')} style={styles.iconLg} />
                <TouchableOpacity style={styles.closeBtn} onPress={() => setStatus('IDLE')}>
                  <Text style={{color: 'white', fontWeight: 'bold'}}>Close</Text>
                </TouchableOpacity>
              </>
            )}

            {status === 'FAILED' && (
              <>
                <Text style={styles.modalTitle}>Upload failed</Text>
                <Text style={styles.modalSub}>Please try again</Text>
                <Image source={require('../assets/failed_icon.png')} style={styles.iconLg} />
                <TouchableOpacity style={styles.closeBtn} onPress={() => setStatus('IDLE')}>
                  <Text style={{color: 'white', fontWeight: 'bold'}}>Close</Text>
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