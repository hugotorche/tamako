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

const SORT_OPTIONS = ['Best', 'Hot', 'New', 'Top', 'Rising'] as const;

export default function HomeScreen() {
  const [sort, setSort] = useState<(typeof SORT_OPTIONS)[number]>('Hot');

  return (
    <View style={styles.container}>
      {/* Sort bar */}
      <View style={styles.sortBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sortScroll}>
          {SORT_OPTIONS.map((option) => (
            <TouchableOpacity
              key={option}
              style={[styles.sortBtn, sort === option && styles.sortBtnActive]}
              onPress={() => setSort(option)}
            >
              <Ionicons
                name={
                  option === 'Hot' ? 'flame' :
                  option === 'New' ? 'sparkles' :
                  option === 'Top' ? 'trophy' :
                  option === 'Rising' ? 'trending-up' :
                  'star'
                }
                size={14}
                color={sort === option ? '#FF4500' : '#818384'}
              />
              <Text style={[styles.sortText, sort === option && styles.sortTextActive]}>
                {option}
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
