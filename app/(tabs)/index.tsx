import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '../../components/PostCard';
import { posts } from '../../data/mockData';
import { useLanguage } from '../../contexts/LanguageContext';
import { TranslationKey } from '../../i18n/translations';

const SORT_OPTIONS: { key: TranslationKey; icon: string }[] = [
  { key: 'best', icon: 'star' },
  { key: 'hot', icon: 'flame' },
  { key: 'new', icon: 'sparkles' },
  { key: 'top', icon: 'trophy' },
  { key: 'rising', icon: 'trending-up' },
];

export default function HomeScreen() {
  const { t } = useLanguage();
  const [sortKey, setSortKey] = useState<TranslationKey>('hot');

  return (
    <View style={styles.container}>
      <View style={styles.sortBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sortScroll}>
          {SORT_OPTIONS.map(({ key, icon }) => (
            <TouchableOpacity
              key={key}
              style={[styles.sortBtn, sortKey === key && styles.sortBtnActive]}
              onPress={() => setSortKey(key)}
            >
              <Ionicons
                name={icon as any}
                size={14}
                color={sortKey === key ? '#FF4500' : '#818384'}
              />
              <Text style={[styles.sortText, sortKey === key && styles.sortTextActive]}>
                {t(key)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <PostCard post={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1B',
  },
  sortBar: {
    borderBottomColor: '#343536',
    borderBottomWidth: 1,
    backgroundColor: '#1A1A1B',
  },
  sortScroll: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#272729',
  },
  sortBtnActive: {
    backgroundColor: '#FF450020',
    borderColor: '#FF4500',
    borderWidth: 1,
  },
  sortText: {
    color: '#818384',
    fontSize: 13,
    fontWeight: '600',
  },
  sortTextActive: {
    color: '#FF4500',
  },
});
