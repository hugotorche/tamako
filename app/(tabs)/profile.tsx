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
import { useLanguage } from '../../contexts/LanguageContext';

export default function ProfileScreen() {
  const { t, lang, toggleLang } = useLanguage();
  const [darkMode, setDarkMode] = useState(true);
  const [nsfwFilter, setNsfwFilter] = useState(false);

  const STATS = [
    { labelKey: 'postKarma' as const, value: '47.2k', icon: '⬆️' },
    { labelKey: 'commentKarma' as const, value: '12.8k', icon: '💬' },
    { labelKey: 'gold' as const, value: '3', icon: '🥇' },
    { labelKey: 'cakeDay' as const, value: 'Jun 4', icon: '🎂' },
  ];

  const ACTIVITY_ITEMS = [
    { icon: 'document-text-outline', labelKey: 'myPosts' as const, count: 142 },
    { icon: 'chatbubble-outline', labelKey: 'myComments' as const, count: 1829 },
    { icon: 'bookmark-outline', labelKey: 'saved' as const, count: 67 },
    { icon: 'heart-outline', labelKey: 'upvoted' as const, count: 5031 },
    { icon: 'arrow-down-outline', labelKey: 'downvoted' as const, count: 234 },
    { icon: 'time-outline', labelKey: 'history' as const, count: null },
  ];

  const SETTINGS_ITEMS = [
    { icon: 'person-outline', labelKey: 'accountSettings' as const },
    { icon: 'shield-checkmark-outline', labelKey: 'privacySafety' as const },
    { icon: 'notifications-outline', labelKey: 'notifications' as const },
    { icon: 'color-palette-outline', labelKey: 'appearance' as const },
    { icon: 'help-circle-outline', labelKey: 'helpCenter' as const },
    { icon: 'log-out-outline', labelKey: 'logOut' as const, destructive: true },
  ] as const;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarRing}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>🐉</Text>
          </View>
        </View>

        <View style={styles.onlineIndicator} />

        <Text style={styles.username}>u/tamako_user</Text>
        <Text style={styles.joinDate}>{t('memberSince')} June 2020</Text>

        <View style={styles.trophyRow}>
          <Text style={styles.trophy}>🏆</Text>
          <Text style={styles.trophy}>⭐</Text>
          <Text style={styles.trophy}>🥈</Text>
        </View>
      </View>

      <View style={styles.statsGrid}>
        {STATS.map((stat) => (
          <View key={stat.labelKey} style={styles.statCard}>
            <Text style={styles.statIcon}>{stat.icon}</Text>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{t(stat.labelKey)}</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('activity')}</Text>
        {ACTIVITY_ITEMS.map((item) => (
          <TouchableOpacity key={item.labelKey} style={styles.menuItem}>
            <Ionicons name={item.icon as any} size={20} color="#818384" />
            <Text style={styles.menuLabel}>{t(item.labelKey)}</Text>
            <View style={styles.menuRight}>
              {item.count !== null && (
                <Text style={styles.menuCount}>{item.count.toLocaleString()}</Text>
              )}
              <Ionicons name="chevron-forward" size={16} color="#818384" />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('preferences')}</Text>

        <View style={styles.menuItem}>
          <Ionicons name="moon-outline" size={20} color="#818384" />
          <Text style={styles.menuLabel}>{t('darkMode')}</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#343536', true: '#FF4500' }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={styles.menuItem}>
          <Ionicons name="eye-off-outline" size={20} color="#818384" />
          <Text style={styles.menuLabel}>{t('nsfwFilter')}</Text>
          <Switch
            value={nsfwFilter}
            onValueChange={setNsfwFilter}
            trackColor={{ false: '#343536', true: '#FF4500' }}
            thumbColor="#FFFFFF"
          />
        </View>

        <TouchableOpacity style={styles.menuItem} onPress={toggleLang}>
          <Ionicons name="language-outline" size={20} color="#818384" />
          <Text style={styles.menuLabel}>{t('language')}</Text>
          <View style={styles.langToggle}>
            <Text style={[styles.langOption, lang === 'en' && styles.langOptionActive]}>EN</Text>
            <Text style={styles.langSep}>|</Text>
            <Text style={[styles.langOption, lang === 'ja' && styles.langOptionActive]}>日本語</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('settings')}</Text>
        {SETTINGS_ITEMS.map((item) => (
          <TouchableOpacity key={item.labelKey} style={styles.menuItem}>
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
              {t(item.labelKey)}
            </Text>
            <Ionicons name="chevron-forward" size={16} color="#818384" />
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.version}>{t('version')}</Text>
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
  langToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#272729',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  langOption: {
    color: '#818384',
    fontSize: 13,
    fontWeight: '700',
  },
  langOptionActive: {
    color: '#FF4500',
  },
  langSep: {
    color: '#343536',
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
