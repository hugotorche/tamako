import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { subreddits, posts, formatMembers } from '../../data/mockData';
import PostCard from '../../components/PostCard';

export default function SubredditScreen() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const sub = subreddits.find((s) => s.name === name);
  const subPosts = posts.filter((p) => p.subreddit === name);
  const [joined, setJoined] = useState(sub?.joined ?? false);

  if (!sub) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Community not found</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.container}
      data={subPosts.length > 0 ? subPosts : posts.slice(0, 3)}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PostCard post={item} />}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 40 }}
      ListHeaderComponent={() => (
        <>
          {/* Banner */}
          <View style={[styles.banner, { backgroundColor: sub.bannerColor }]}>
            <Text style={styles.bannerEmoji}>{sub.icon}</Text>
          </View>

          {/* Sub info */}
          <View style={styles.subInfo}>
            <View style={styles.subRow}>
              <View style={[styles.subIconLarge, { backgroundColor: sub.bannerColor }]}>
                <Text style={styles.subIconEmoji}>{sub.icon}</Text>
              </View>
              <View style={styles.subTitleCol}>
                <Text style={styles.displayName}>{sub.displayName}</Text>
                <Text style={styles.subName}>r/{sub.name}</Text>
              </View>
            </View>

            <Text style={styles.description}>{sub.description}</Text>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{formatMembers(sub.memberCount)}</Text>
                <Text style={styles.statLabel}>Members</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <View style={styles.onlineRow}>
                  <View style={styles.onlineDot} />
                  <Text style={styles.statValue}>{formatMembers(sub.onlineCount)}</Text>
                </View>
                <Text style={styles.statLabel}>Online</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}># Top 5%</Text>
                <Text style={styles.statLabel}>Ranked by size</Text>
              </View>
            </View>

            <View style={styles.btnRow}>
              <TouchableOpacity
                style={[styles.joinBtnLarge, joined && styles.joinedBtnLarge]}
                onPress={() => setJoined(!joined)}
              >
                <Text style={[styles.joinBtnText, joined && { color: '#D7DADC' }]}>
                  {joined ? 'Joined' : 'Join'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="create-outline" size={18} color="#818384" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="notifications-outline" size={18} color="#818384" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="share-social-outline" size={18} color="#818384" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconBtn}>
                <Ionicons name="ellipsis-horizontal" size={18} color="#818384" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Sort bar */}
          <View style={styles.sortBar}>
            {['Hot', 'New', 'Top', 'Rising'].map((opt) => (
              <TouchableOpacity key={opt} style={styles.sortOpt}>
                <Ionicons
                  name={opt === 'Hot' ? 'flame-outline' : opt === 'New' ? 'sparkles-outline' : opt === 'Top' ? 'trophy-outline' : 'trending-up-outline'}
                  size={14}
                  color="#818384"
                />
                <Text style={styles.sortOptText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1B',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A1A1B',
  },
  notFoundText: {
    color: '#818384',
    fontSize: 16,
  },
  banner: {
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerEmoji: {
    fontSize: 48,
    opacity: 0.3,
  },
  subInfo: {
    padding: 16,
    gap: 12,
    borderBottomColor: '#272729',
    borderBottomWidth: 8,
  },
  subRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 10,
    marginTop: -30,
  },
  subIconLarge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: '#1A1A1B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subIconEmoji: {
    fontSize: 30,
  },
  subTitleCol: {
    gap: 2,
    paddingBottom: 4,
  },
  displayName: {
    color: '#D7DADC',
    fontSize: 20,
    fontWeight: '700',
  },
  subName: {
    color: '#818384',
    fontSize: 13,
  },
  description: {
    color: '#D7DADC',
    fontSize: 14,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stat: {
    gap: 2,
  },
  statValue: {
    color: '#D7DADC',
    fontSize: 14,
    fontWeight: '700',
  },
  statLabel: {
    color: '#818384',
    fontSize: 11,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#343536',
  },
  onlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#46D160',
  },
  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  joinBtnLarge: {
    flex: 1,
    backgroundColor: '#FF4500',
    borderRadius: 24,
    paddingVertical: 10,
    alignItems: 'center',
  },
  joinedBtnLarge: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#818384',
  },
  joinBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#818384',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sortBar: {
    flexDirection: 'row',
    gap: 8,
    padding: 12,
    borderBottomColor: '#343536',
    borderBottomWidth: 1,
  },
  sortOpt: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#272729',
  },
  sortOptText: {
    color: '#818384',
    fontSize: 13,
    fontWeight: '600',
  },
});
