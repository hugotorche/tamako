import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const STATS = [
  { label: 'Post Karma', value: '47.2k', icon: '⬆️' },
  { label: 'Comment Karma', value: '12.8k', icon: '💬' },
  { label: 'Gold', value: '3', icon: '🥇' },
  { label: 'Cake Day', value: 'Jun 4', icon: '🎂' },
];

const SETTINGS_ITEMS = [
  { icon: 'person-outline', label: 'Account settings' },
  { icon: 'shield-checkmark-outline', label: 'Privacy & Safety' },
  { icon: 'notifications-outline', label: 'Notifications' },
  { icon: 'color-palette-outline', label: 'Appearance' },
  { icon: 'help-circle-outline', label: 'Help Center' },
  { icon: 'log-out-outline', label: 'Log Out', destructive: true },
] as const;

export default function ProfileScreen() {
  const [darkMode, setDarkMode] = useState(true);
  const [nsfwFilter, setNsfwFilter] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Avatar & name */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>🐉</Text>
          </View>
        </View>

        <View style={styles.onlineIndicator} />

        <Text style={styles.username}>u/tamako_user</Text>
        <Text style={styles.joinDate}>Member since June 2020</Text>

        <View style={styles.trophyRow}>
          <Text style={styles.trophy}>🏆</Text>
          <Text style={styles.trophy}>⭐</Text>
          <Text style={styles.trophy}>🥈</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsGrid}>
        {STATS.map((stat) => (
          <View key={stat.label} style={styles.statCard}>
            <Text style={styles.statIcon}>{stat.icon}</Text>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Quick actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ACTIVITY</Text>
        {[
          { icon: 'document-text-outline', label: 'My Posts', count: 142 },
          { icon: 'chatbubble-outline', label: 'My Comments', count: 1829 },
          { icon: 'bookmark-outline', label: 'Saved', count: 67 },
          { icon: 'heart-outline', label: 'Upvoted', count: 5031 },
          { icon: 'arrow-down-outline', label: 'Downvoted', count: 234 },
          { icon: 'time-outline', label: 'History', count: null },
        ].map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuItem}>
            <Ionicons name={item.icon as any} size={20} color="#818384" />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <View style={styles.menuRight}>
              {item.count !== null && (
                <Text style={styles.menuCount}>{item.count.toLocaleString()}</Text>
              )}
              <Ionicons name="chevron-forward" size={16} color="#818384" />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Preferences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>PREFERENCES</Text>
        <View style={styles.menuItem}>
          <Ionicons name="moon-outline" size={20} color="#818384" />
          <Text style={styles.menuLabel}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#343536', true: '#FF4500' }}
            thumbColor="#FFFFFF"
          />
        </View>
        <View style={styles.menuItem}>
          <Ionicons name="eye-off-outline" size={20} color="#818384" />
          <Text style={styles.menuLabel}>NSFW Filter</Text>
          <Switch
            value={nsfwFilter}
            onValueChange={setNsfwFilter}
            trackColor={{ false: '#343536', true: '#FF4500' }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      {/* Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>SETTINGS</Text>
        {SETTINGS_ITEMS.map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuItem}>
            <Ionicons
              name={item.icon as any}
              size={20}
              color={'destructive' in item && item.destructive ? '#FF585B' : '#818384'}
            />
            <Text
              style={[
                styles.menuLabel,
                'destructive' in item && item.destructive && { color: '#FF585B' },
              ]}
            >
              {item.label}
            </Text>
            <Ionicons name="chevron-forward" size={16} color="#818384" />
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.version}>Tamako v1.0.0 — All rights reserved</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A1B',
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 24,
    gap: 6,
    borderBottomColor: '#272729',
    borderBottomWidth: 8,
    position: 'relative',
  },
  avatarRing: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 3,
    borderColor: '#FF4500',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#272729',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 40,
  },
  onlineIndicator: {
    position: 'absolute',
    top: 88,
    right: '50%',
    marginRight: -52,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#46D160',
    borderWidth: 2,
    borderColor: '#1A1A1B',
  },
  username: {
    color: '#D7DADC',
    fontSize: 20,
    fontWeight: '700',
  },
  joinDate: {
    color: '#818384',
    fontSize: 13,
  },
  trophyRow: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
  },
  trophy: {
    fontSize: 18,
  },
  statsGrid: {
    flexDirection: 'row',
    padding: 16,
    gap: 10,
    borderBottomColor: '#272729',
    borderBottomWidth: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#272729',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    gap: 3,
  },
  statIcon: {
    fontSize: 18,
  },
  statValue: {
    color: '#D7DADC',
    fontSize: 14,
    fontWeight: '700',
  },
  statLabel: {
    color: '#818384',
    fontSize: 10,
    textAlign: 'center',
  },
  section: {
    borderBottomColor: '#272729',
    borderBottomWidth: 8,
    paddingBottom: 8,
  },
  sectionTitle: {
    color: '#818384',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  menuLabel: {
    flex: 1,
    color: '#D7DADC',
    fontSize: 15,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  menuCount: {
    color: '#818384',
    fontSize: 13,
  },
  version: {
    color: '#818384',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 8,
  },
});
