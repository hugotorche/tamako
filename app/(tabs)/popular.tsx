import React, { useState } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, Text, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PostCard from '../../components/PostCard';
import { posts } from '../../data/mockData';
import { useLanguage } from '../../contexts/LanguageContext';
import { TranslationKey } from '../../i18n/translations';

const TIME_KEYS: TranslationKey[] = ['now', 'today', 'thisWeek', 'thisMonth', 'thisYear', 'allTime'];

const popularPosts = [...posts].sort((a, b) => b.votes - a.votes);

export default function PopularScreen() {
  const { t } = useLanguage();
  const [timeKey, setTimeKey] = useState<TranslationKey>('today');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="flame" size={20} color="#FF4500" />
        <Text style={styles.headerTitle}>{t('popularPosts')}</Text>
      </View>

      <View style={styles.timeBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.timeScroll}>
          {TIME_KEYS.map((key) => (
            <TouchableOpacity
              key={key}
              style={[styles.timeBtn, timeKey === key && styles.timeBtnActive]}
              onPress={() => setTimeKey(key)}
            >
              <Text style={[styles.timeText, timeKey === key && styles.timeTextActive]}>{t(key)}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={popularPosts}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomColor: '#343536',
    borderBottomWidth: 1,
  },
  headerTitle: {
    color: '#D7DADC',
    fontSize: 18,
    fontWeight: '700',
  },
  timeBar: {
    borderBottomColor: '#343536',
    borderBottomWidth: 1,
  },
  timeScroll: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  timeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#272729',
  },
  timeBtnActive: {
    backgroundColor: '#FF450020',
    borderColor: '#FF4500',
    borderWidth: 1,
  },
  timeText: {
    color: '#818384',
    fontSize: 13,
    fontWeight: '600',
  },
  timeTextActive: {
    color: '#FF4500',
  },
});
