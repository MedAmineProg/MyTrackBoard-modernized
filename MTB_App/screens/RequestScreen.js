import React from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, RefreshControl } from 'react-native';
import useApi from '../services/useApi';

const statusColor = (s) => {
  const v = (s || '').toLowerCase();
  if (v === 'accepted') return '#28a745';
  if (v === 'refused') return '#dc3545';
  return '#f0ad4e'; // pending / default
};

const Badge = ({ status }) => (
  <View style={[styles.badge, { backgroundColor: statusColor(status) }]}>
    <Text style={styles.badgeText}>{status || 'Pending'}</Text>
  </View>
);

const RequestScreen = () => {
  const conge = useApi('/conge/getAll');
  const paiement = useApi('/paiement/getAll');

  const loading = conge.loading || paiement.loading;
  const reloadAll = () => { conge.reload(); paiement.reload(); };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#307ecc" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={reloadAll} />}
    >
      <Text style={styles.section}>Leave requests</Text>
      {conge.data.length === 0 ? (
        <Text style={styles.muted}>No leave requests.</Text>
      ) : (
        conge.data.map((item) => (
          <View style={styles.card} key={item._id}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.type_conge}</Text>
              <Text style={styles.muted}>{item.duree_conge}</Text>
            </View>
            <Badge status={item.status} />
          </View>
        ))
      )}

      <Text style={styles.section}>Payment requests</Text>
      {paiement.data.length === 0 ? (
        <Text style={styles.muted}>No payment requests.</Text>
      ) : (
        paiement.data.map((item) => (
          <View style={styles.card} key={item._id}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.type_paie}</Text>
              {item.date_depot ? (
                <Text style={styles.muted}>{new Date(item.date_depot).toLocaleDateString()}</Text>
              ) : null}
            </View>
            <Badge status={item.status} />
          </View>
        ))
      )}
    </ScrollView>
  );
};

export default RequestScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  section: { fontSize: 16, fontWeight: 'bold', color: '#307ecc', paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8 },
  card: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  title: { fontSize: 15, fontWeight: '600', color: '#222' },
  muted: { color: '#777', marginTop: 2, paddingHorizontal: 16 },
  badge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
});
