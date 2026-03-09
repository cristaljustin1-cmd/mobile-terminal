import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, BackHandler, Platform } from 'react-native';
import { styles } from '../styles/timekeeping';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { database } from '../model/database';
import Student from '../model/Student';
import { Q } from '@nozbe/watermelondb';
import NfcManager, { NfcTech, TagEvent } from 'react-native-nfc-manager';

type SwipeStatus = 'IDLE' | 'LOG_IN' | 'LOG_OUT' | 'EXPIRED' | 'INVALID' | 'NOT_IN_WHITELIST';

interface Props { onBack: () => void; }

// ── Converts NFC tag ID bytes to hex string (e.g. "CF266CE8") ──────────────
const bytesToHex = (bytes: number[]): string => {
  return bytes.map(b => b.toString(16).toUpperCase().padStart(2, '0')).join('');
};

const TimekeepingScreen = ({ onBack }: Props) => {
  const [status, setStatus] = useState<SwipeStatus>('IDLE');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [displayName, setDisplayName] = useState<string>('');
  const [displayStudentId, setDisplayStudentId] = useState<string>('');
  const [displayTime, setDisplayTime] = useState<string>('');
  const [nfcSupported, setNfcSupported] = useState(false);
  const [scanning, setScanning] = useState(false);
  const insets = useSafeAreaInsets();

  // ── NFC Init ──────────────────────────────────────────────────────────────
  useEffect(() => {
    const initNfc = async () => {
      try {
        const supported = await NfcManager.isSupported();
        setNfcSupported(supported);
        if (supported) {
          await NfcManager.start();
          console.log('✅ NFC started');
        } else {
          console.warn('❌ NFC not supported on this device');
        }
      } catch (error) {
        console.error('NFC init error:', error);
      }
    };
    initNfc();

    return () => {
      NfcManager.cancelTechnologyRequest().catch(() => {});
    };
  }, []);

  // ── NFC Scan ──────────────────────────────────────────────────────────────
  const startNfcScan = async () => {
  if (!nfcSupported || scanning) return;

  setScanning(true);
  try {
    // Try NfcA first (reads UID from most cards)
    await NfcManager.requestTechnology([
      NfcTech.NfcA,
      NfcTech.NfcB,
      NfcTech.NfcF,
      NfcTech.NfcV,
      NfcTech.IsoDep,
      NfcTech.Ndef,
    ]);

    const tag: TagEvent = await NfcManager.getTag() as TagEvent;
    console.log('📡 RAW TAG:', JSON.stringify(tag, null, 2)); // ← see everything

    if (tag?.id) {
      const uid = bytesToHex(tag.id as unknown as number[]);
      console.log('📡 Card UID:', uid);
      await handleCardTap(uid);
    } else {
      setStatus('INVALID');
      resetToIdle();
    }
  } catch (error) {
    console.error('NFC scan error:', error);
  } finally {
    NfcManager.cancelTechnologyRequest().catch(() => {});
    setScanning(false);
  }
};

  // ── Card Lookup ───────────────────────────────────────────────────────────
  const handleCardTap = async (uid: string) => {
    try {
      const studentsCollection = database.get<Student>('whitelist');

      // Query by card_uid instead of student_id
      const results = await studentsCollection.query(
        Q.where('card_uid', uid)
      ).fetch();

      const tapTime = formatTime(new Date());

      if (results.length > 0) {
        const student = results[0];
        setDisplayName(student.fullName);
        setDisplayStudentId(student.studentId);
        setDisplayTime(tapTime);

        if (student.status === 'Expired') {
          setStatus('EXPIRED');
        } else {
          // Toggle LOG_IN / LOG_OUT based on last status
          setStatus(prev => prev === 'LOG_IN' ? 'LOG_OUT' : 'LOG_IN');
        }
      } else {
        setDisplayName('Unknown');
        setDisplayStudentId('N/A');
        setDisplayTime(tapTime);
        setStatus('NOT_IN_WHITELIST');
      }
    } catch (error) {
      console.error('Card lookup error:', error);
      setStatus('INVALID');
    }

    resetToIdle();
  };

  const resetToIdle = () => {
    setTimeout(() => {
      setStatus('IDLE');
      setDisplayName('');
      setDisplayStudentId('');
      setDisplayTime('');
    }, 5000);
  };

  // ── Clock ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // ── Back Handler ──────────────────────────────────────────────────────────
  useEffect(() => {
    const backAction = () => { onBack(); return true; };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => backHandler.remove();
  }, [onBack]);

  // ── Date/Time Formatters ──────────────────────────────────────────────────
  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'
    };
    const formatted = date.toLocaleDateString('en-US', options);
    const parts = formatted.split(', ');
    return `${parts[1]}, ${parts[2]} (${parts[0]})`;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true,
    });
  };

  // ── Render Center Content ─────────────────────────────────────────────────
  const renderCentralContent = () => {
    if (status === 'IDLE') {
      return (
        <TouchableOpacity
          style={styles.readerArea}
          onPress={startNfcScan} // ← replaces simulateTap
          disabled={scanning}
        >
          <Image source={require('../assets/tap_icon.png')} style={styles.readerIcon} />
          <Text style={styles.readerText}>
            {scanning ? 'Scanning...' : 'Please tap the card\non the reader'}
          </Text>
        </TouchableOpacity>
      );
    }

    let displayImage = require('../assets/user_placeholder.png');
    if (status === 'NOT_IN_WHITELIST') displayImage = require('../assets/niwl_icon.png');
    if (status === 'INVALID') displayImage = require('../assets/invalid_card.png');

    return (
      <View style={{ alignItems: 'center', flex: 1, justifyContent: 'center' }}>
        <View style={styles.imageContainer}>
          <Image source={displayImage} style={styles.profileImg} />
        </View>
        {(status === 'LOG_IN' || status === 'LOG_OUT' || status === 'EXPIRED') && (
          <>
            <Text style={styles.userName}>{displayName}</Text>
            <Text style={styles.userId}>{displayStudentId}</Text>
            <Text style={{ marginTop: 5 }}>{displayTime}</Text>
          </>
        )}
      </View>
    );
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.header}>
        <Image source={require('../assets/mycampus_logo.png')} style={styles.logo} />
        <Text style={styles.uniText}>UNIVERSITY OF SOUTHERN MINDANAO</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Timekeeping</Text>

        <View style={styles.timeCard}>
          <Text style={styles.dateText}>{formatDate(currentTime)}</Text>
          <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
        </View>

        {renderCentralContent()}

        {status === 'LOG_IN' && (
          <TouchableOpacity
            style={[styles.statusFooter, { backgroundColor: '#00C851' }]}
            onPress={() => setStatus('IDLE')}
          >
            <Text style={styles.statusText}>LOG IN</Text>
          </TouchableOpacity>
        )}

        {status === 'LOG_OUT' && (
          <TouchableOpacity
            style={[styles.statusFooter, { backgroundColor: '#2E2E2E' }]}
            onPress={() => setStatus('IDLE')}
          >
            <Text style={styles.statusText}>LOG OUT</Text>
          </TouchableOpacity>
        )}

        {status === 'NOT_IN_WHITELIST' && (
          <View style={[styles.statusFooter, { backgroundColor: '#FF0000' }]}>
            <Text style={styles.statusText}>NOT IN WHITELIST</Text>
          </View>
        )}

        {status === 'INVALID' && (
          <View style={[styles.statusFooter, { backgroundColor: '#FF0000' }]}>
            <Text style={styles.statusText}>INVALID CARD</Text>
          </View>
        )}

        {status === 'EXPIRED' && (
          <View style={[styles.statusFooter, { backgroundColor: '#FF0000' }]}>
            <Text style={styles.statusText}>CARD EXPIRED</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default TimekeepingScreen;