import React, { useEffect, useState } from 'react';
import { View, SafeAreaView, StyleSheet, ScrollView, Text, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import { getUser } from '../../services/auth';
import api from '../../services/api';

const ProfileScreen = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await getUser();
        if (stored && stored.id) {
          const res = await api.get(`/employe/getbyId/${stored.id}`);
          setProfile(res.data.data || stored);
        } else {
          setProfile(stored);
        }
      } catch {
        setProfile(await getUser());
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#307ecc" />
      </View>
    );
  }

  const p = profile || {};
  const fullName = [p.nom, p.prenom].filter(Boolean).join(' ') || 'Unknown user';
  const initial = (p.nom || p.email || '?').charAt(0).toUpperCase();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.userInfoSection}>
          <View style={{ flexDirection: 'row', marginTop: 15, alignItems: 'center' }}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initial}</Text>
            </View>
            <View style={{ marginLeft: 20 }}>
              <Text style={styles.title}>{fullName}</Text>
              {p.loginStatus ? <Text style={styles.caption}>{p.loginStatus}</Text> : null}
            </View>
          </View>
        </View>

        <View style={styles.userInfoSection}>
          {p.email ? <Row icon="email" text={p.email} /> : null}
          {p.tel ? <Row icon="phone" text={String(p.tel)} /> : null}
          {p.adresse ? <Row icon="map-marker-radius" text={p.adresse} /> : null}
          {p.situ_fam ? <Row icon="account-heart-outline" text={p.situ_fam} /> : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const Row = ({ icon, text }) => (
  <View style={styles.row}>
    <Icon name={icon} color="#777777" size={20} />
    <Text style={{ color: '#555', marginLeft: 20 }}>{text}</Text>
  </View>
);

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#9eddee', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 34, fontWeight: 'bold' },
  userInfoSection: { paddingHorizontal: 30, marginBottom: 25 },
  title: { fontSize: 24, fontWeight: 'bold' },
  caption: { fontSize: 14, color: '#777', marginTop: 4 },
  row: { flexDirection: 'row', marginBottom: 12, alignItems: 'center' },
});
