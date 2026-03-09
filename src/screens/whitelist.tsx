import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Modal, BackHandler } from 'react-native';
import { styles } from '../styles/whitelist';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type WhitelistStatus = 'IDLE' | 'LOADING' | 'SYNCING' | 'SUCCESS' | 'FAILED';

interface Props { onBack: () => void; }

const WhitelistScreen = ({onBack} : Props) => {
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState<WhitelistStatus>('IDLE');
  useEffect(() => {
      const backAction = () => {
        onBack(); 
        return true; 
      };
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction,
      );
      return () => backHandler.remove();
    }, [onBack]);
  const handleUpdate = () => {
    setStatus('SYNCING');
    setTimeout(() => setStatus('SUCCESS'), 2000);
  };

  return (
    <View style={[styles.container, {paddingBottom: insets.bottom}]}>
      {/* 1. Header Area */}
      <View style={styles.header}>
        <Image source={require('../assets/mycampus_logo.png')} style={styles.logoHeader} />
        <Text style={styles.uniText}>UNIVERSITY OF SOUTHERN MINDANAO</Text>
      </View>

      {/* 2. Main Whitelist Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Whitelist</Text>
        
        <View style={styles.searchRow}>
          <TextInput style={styles.searchInput} placeholder="ID Number" />
          <TouchableOpacity style={styles.searchBtn}>
            <Text style={{color: 'white'}}>🔍 Search</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listArea}>
          <Image source={require('../assets/empty_list.png')} style={{width: 100, height: 100, opacity: 1}} />
          <Text style={{color: '#000000', marginTop: 10, fontSize: 16}}>No whitelist records.</Text>
        </View>

        <View style={styles.footerRow}>
          <TouchableOpacity onPress={() => setStatus('LOADING')}><Text style={{color: '#666',}}>LOAD ALL</Text></TouchableOpacity>
          <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
            <Text style={{color: 'white', fontWeight: 'bold'}}>UPDATE LIST</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* 3. Reusable Status Modal */}
      <Modal transparent visible={status !== 'IDLE'} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            {status === 'LOADING' && (
              <>
              <Image source={require('../assets/loading_icon.png')} style={styles.iconLg} />
                {/* <ActivityIndicator size="large" color={styles.updateBtn.backgroundColor} /> */}
                <Text style={[styles.modalTitle, {marginTop: 20}]}>Loading...</Text>
                <Text style={styles.modalSub}>Please standby</Text>
              </>
            )}

            {status === 'SYNCING' && (
              <>
                <Image source={require('../assets/sync_icon.png')} style={styles.iconLg} />
                <Text style={styles.modalTitle}>Syncing with server...</Text>
                <Text style={styles.modalSub}>Getting whitelist data</Text>
                <TouchableOpacity onPress={() => setStatus('IDLE')}><Text style={{color: 'red'}}>Cancel</Text></TouchableOpacity>
              </>
            )}

            {status === 'SUCCESS' && (
              <>
                <Image source={require('../assets/success_icon.png')} style={styles.iconLg} />
                <Text style={styles.modalTitle}>Sync successful</Text>
                <Text style={styles.modalSub}>500 records retrieved</Text>
                <TouchableOpacity style={styles.closeBtn} onPress={() => setStatus('IDLE')}>
                  <Text style={{color: 'white', fontWeight: 'bold'}}>Close</Text>
                </TouchableOpacity>
              </>
            )}

            {status === 'FAILED' && (
              <>
                <Image source={require('../assets/failed_icon.png')} style={styles.iconLg} />
                <Text style={[styles.modalTitle, {color: 'red'}]}>Sync failed</Text>
                <Text style={styles.modalSub}>Please try again</Text>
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

export default WhitelistScreen;