import React from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import useApi from '../services/useApi';

const MessageScreen = () => {
  const { data: messages, loading, error, reload } = useApi('/message/getAll');

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#307ecc" />
      </View>
    );
  }
  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.muted}>Could not load messages.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={messages}
        keyExtractor={(item) => item._id}
        onRefresh={reload}
        refreshing={loading}
        ListEmptyComponent={
          <View style={styles.centered}><Text style={styles.muted}>No messages yet.</Text></View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{(item.par || '?').charAt(0)}</Text>
            </View>
            <View style={styles.textSection}>
              <View style={styles.userInfoText}>
                <Text style={styles.userName}>{item.par}</Text>
                {item.time ? (
                  <Text style={styles.postTime}>{new Date(item.time).toLocaleDateString()}</Text>
                ) : null}
              </View>
              <Text style={styles.subject}>{item.title}</Text>
              <Text style={styles.messageText} numberOfLines={2}>{item.description}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default MessageScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { flexDirection: 'row', padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#9eddee', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  textSection: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  userInfoText: { flexDirection: 'row', justifyContent: 'space-between' },
  userName: { fontWeight: 'bold', fontSize: 15 },
  postTime: { color: '#666', fontSize: 12 },
  subject: { fontWeight: '600', color: '#333', marginTop: 2 },
  messageText: { color: '#555', marginTop: 2 },
  muted: { color: '#777' },
});
