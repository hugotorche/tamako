import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { useLanguage } from '../../contexts/LanguageContext';

function TamakoLogo() {
  return (
    <View style={styles.logoWrap}>
      <Text style={styles.logoText}>tamako</Text>
    </View>
  );
}

export default function TabLayout() {
  const { t } = useLanguage();

  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#1A1A1B',
          borderTopColor: '#343536',
          borderTopWidth: 1,
          height: 56,
        },
        tabBarActiveTintColor: '#FF4500',
        tabBarInactiveTintColor: '#818384',
        tabBarShowLabel: false,
        headerStyle: { backgroundColor: '#1A1A1B' },
        headerTintColor: '#D7DADC',
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t('home'),
          headerTitle: () => <TamakoLogo />,
          headerRight: () => (
            <View style={styles.headerRight}>
              <TouchableOpacity style={styles.headerBtn}>
                <Ionicons name="search" size={22} color="#D7DADC" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerBtn}>
                <Ionicons name="notifications-outline" size={22} color="#D7DADC" />
              </TouchableOpacity>
            </View>
          ),
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="popular"
        options={{
          title: t('popular'),
          headerTitle: t('popular'),
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'flame' : 'flame-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: t('create'),
          headerTitle: t('createPost'),
          tabBarIcon: ({ color }) => (
            <View style={styles.createBtn}>
              <Ionicons name="add" size={26} color="#FFFFFF" />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="communities"
        options={{
          title: t('communities'),
          headerTitle: t('communities'),
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'grid' : 'grid-outline'} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t('profile'),
          headerTitle: t('profile'),
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'person-circle' : 'person-circle-outline'} size={26} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  logoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  logoText: {
    color: '#FF4500',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  headerRight: {
    flexDirection: 'row',
    marginRight: 8,
    gap: 8,
  },
  headerBtn: {
    padding: 4,
  },
  createBtn: {
    backgroundColor: '#FF4500',
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
});
