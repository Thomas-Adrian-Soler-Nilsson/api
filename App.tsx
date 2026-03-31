import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, StatusBar as RNStatusBar } from 'react-native';
import { StatusBar } from 'expo-status-bar';

interface User {
  id: number;
  name: string;
  email: string;
  address: {
    city: string;
  };
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(json => setUsers(json));
  }, []);

  const renderUser = ({ item }: { item: User }) => (
    <View>
      <View style={styles.infoContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email.toLowerCase()}</Text>
      </View>
      
      <View style={styles.cityCard}>
        <Text style={styles.cityText1}>Cidade</Text>
        <Text style={styles.cityText2}>{item.address.city}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Usuários</Text>
        <Text style={styles.headerSubtitle}>{users.length} usuários encontrados</Text>
      </View>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderUser}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
      <StatusBar style="dark" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: RNStatusBar.currentHeight || 40,
  },
  header: {
    paddingHorizontal: 25,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  infoContainer: {
    flex: 1,
    marginRight: 10,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#2D3436',
    marginBottom: 4,
  },
  email: {
    fontSize: 13,
    color: '#636E72',
    fontWeight: '500',
  },
  cityCard: {
    backgroundColor: '#ffffff93', 
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ff0909',
  },
  cityText1: {
    fontSize: 10,
    color: '#999',
    fontWeight: '500',
  },
  cityText2: {
    fontSize: 12,
    color: '#ff0909',
    fontWeight: '600',
  },
});