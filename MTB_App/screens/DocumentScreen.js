import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons as Icon } from '@expo/vector-icons';
import useApi from '../services/useApi';

const DocumentScreen = () => {
  const { data: documents, loading, error, reload } = useApi('/document/getAll');

  if (loading) return <Centered><ActivityIndicator size="large" color="#307ecc" /></Centered>;
  if (error) return <Centered><Text style={styles.muted}>Could not load documents.</Text></Centered>;

  return (
    <View style={styles.container}>
      <FlatList
        data={documents}
        keyExtractor={(item) => item._id}
        onRefresh={reload}
        refreshing={loading}
        ListEmptyComponent={<Centered><Text style={styles.muted}>No documents yet.</Text></Centered>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Icon name="file-document-outline" size={28} color="#307ecc" />
            <View style={styles.textSection}>
              <Text style={styles.title}>{item.description || item.file}</Text>
              <Text style={styles.muted}>{item.type} · {item.file}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

const Centered = ({ children }) => (
  <View style={styles.centered}>{children}</View>
);

export default DocumentScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  textSection: { flex: 1, marginLeft: 12 },
  title: { fontSize: 15, fontWeight: '600', color: '#222' },
  muted: { color: '#777', marginTop: 2 },
});
