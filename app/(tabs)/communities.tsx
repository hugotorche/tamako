import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { subreddits, formatMembers } from '../../data/mockData';
import { useLanguage } from '../../contexts/LanguageContext';

export default function CommunitiesScreen() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [joinedMap, setJoinedMap] = useState<Record<string, boolean>>(
    Object.fromEntries(subreddits.map((s) => [s.id, s.joined]))
  );
  const router = useRouter();

  const filtered = subreddits.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleJoin = (id: string) => {
    setJoinedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons name="search" size={16} color="#818384" />
        <TextInput
          style={styles.searchInput}
          placeholder={t('searchCommunities')}
          placeholderTextColor="#818384"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={16} color="#818384" />
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => router.push(`/t/${item.name}`)}
          >
            <View style={[styles.icon, { backgroundColor: item.bannerColor }]}>
              <Text style={styles.iconEmoji}>{item.icon}</Text>
            </View>

            <View style={styles.info}>
              <Text style={styles.name}>{item.displayName}</Text>
              <Text style={styles.members}>
                {formatMembers(item.memberCount)} {t('members')}
                {'  •  '}
                <Text style={styles.online}>{formatMembers(item.onlineCount)} {t('online')}</Text>
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.joinBtn, joinedMap[item.id] && styles.joinedBtn]}
              onPress={() => toggleJoin(item.id)}
            >
              <Text style={[styles.joinText, joinedMap[item.id] && styles.joinedText]}>
                {joinedMap[item.id] ? t('joined') : t('join')}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListHeaderComponent={() => (
          <Text style={styles.sectionLabel}>{t('yourCommunities')}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1B',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    margin: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: '#272729',
  },
  searchInput: {
    flex: 1,
    color: '#D7DADC',
    fontSize: 14,
  },
  sectionLabel: {
    color: '#818384',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconEmoji: {
    fontSize: 22,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: '#D7DADC',
    fontSize: 15,
    fontWeight: '600',
  },
  members: {
    color: '#818384',
    fontSize: 12,
  },
  online: {
    color: '#46D160',
  },
  joinBtn: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#FF4500',
  },
  joinedBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#818384',
  },
  joinText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  joinedText: {
    color: '#818384',
  },
  separator: {
    height: 1,
    backgroundColor: '#272729',
    marginLeft: 72,
  },
});
