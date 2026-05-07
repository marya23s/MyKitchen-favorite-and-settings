import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Switch, Image, ScrollView, Platform, StatusBar, Alert } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

// تأكدي أن navigation ممررة هنا كـ Prop
export default function SettingsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(false);
  const [appUpdates, setAppUpdates] = useState(true);
  const [reduceData, setReduceData] = useState(true);

  const handleToggle = async (type, value) => {
    try {
      if (type === 'notifications') setNotifications(value);
      else if (type === 'updates') setAppUpdates(value);
      else if (type === 'data') setReduceData(value);
    } catch (e) {
      Alert.alert("Error", "Could not save preferences.");
    }
  };

  // دالة الـ Render المعدلة لتقبل الضغط بشكل صحيح
  const renderItem = (iconName, label, type, value, onValueChange, onPressAction) => (
    <TouchableOpacity 
      style={styles.itemContainer} 
      onPress={onPressAction} 
      activeOpacity={0.7}
      disabled={type === 'switch'} // السويتش لا يحتاج ضغط على السطر كامل
    >
      <View style={styles.itemLeft}>
        <Ionicons name={iconName} size={22} color="#444" style={styles.itemIcon} />
        <Text style={styles.itemText}>{label}</Text>
      </View>
      {type === 'arrow' && (
        <Ionicons name="chevron-forward" size={20} color="#FF6F61" />
      )}
      {type === 'switch' && (
        <Switch
          trackColor={{ false: '#f0f0f0', true: '#FF6F61' }}
          thumbColor="#fff"
          onValueChange={onValueChange}
          value={value}
        />
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color="#FF6F61" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* قسم البروفايل - الانتقال لصفحة ProfileSetup */}
        <TouchableOpacity 
          style={styles.profileSection} 
          onPress={() => navigation.navigate('ProfileSetup')}
        >
          <View style={styles.profileLeft}>
            <Image 
              source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-B25KvAW7lLwKch2dopCRFsjYhVsrCMalUA&s' }} 
              style={styles.profileImage} 
            />
            <Text style={styles.profileText}>User Profile</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#FF6F61" />
        </TouchableOpacity>

        <View style={styles.section}>
          {renderItem('notifications-outline', 'Notification', 'switch', notifications, (v) => handleToggle('notifications', v))}
          {renderItem('refresh-outline', 'App Updates', 'switch', appUpdates, (v) => handleToggle('updates', v))}
          
          {/* الانتقال لصفحة Login */}
          {renderItem('person-add-outline', 'Add Account', 'arrow', null, null, () => navigation.navigate('Login'))}
        </View>

        <View style={styles.section}>
          {renderItem('trending-up-outline', 'Reduce Data Usage', 'switch', reduceData, (v) => handleToggle('data', v))}
        </View>

        {/* الانتقال لصفحة Onboarding */}
        <TouchableOpacity 
          style={styles.logoutButton} 
          onPress={() => navigation.navigate('Onboarding')}
        >
          <MaterialCommunityIcons name="logout" size={22} color="#FF6F61" style={styles.logoutIcon} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF9F6' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  backButton: { padding: 8, backgroundColor: '#fff', borderRadius: 20 },
  headerTitle: { fontSize: 20, fontWeight: '600', color: '#FF6F61', flex: 1, textAlign: 'center', marginRight: 40 },
  scrollContent: { padding: 16 },
  profileSection: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 16 },
  profileLeft: { flexDirection: 'row', alignItems: 'center' },
  profileImage: { width: 60, height: 60, borderRadius: 30, marginRight: 16 },
  profileText: { fontSize: 18, fontWeight: '600', color: '#333' },
  section: { backgroundColor: '#fff', borderRadius: 16, marginBottom: 16, overflow: 'hidden' },
  itemContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  itemIcon: { marginRight: 16, width: 24, textAlign: 'center' },
  itemText: { fontSize: 14, color: '#333', fontWeight: '500' },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: 16, paddingVertical: 16, marginTop: 8 },
  logoutIcon: { marginRight: 10 },
  logoutText: { fontSize: 16, fontWeight: '600', color: '#FF6F61' },
});