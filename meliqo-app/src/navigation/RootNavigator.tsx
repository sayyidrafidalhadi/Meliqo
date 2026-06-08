import { View, Text, StyleSheet, Pressable } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import HomeStack from './HomeStack';
import SearchStack from './SearchStack';
import LibraryStack from './LibraryStack';
import PremiumScreen from '../screens/PremiumScreen';
import PlayerScreen from '../screens/PlayerScreen';
import { usePlayerStore } from '../store/playerStore';
import { colors } from '../theme';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

const tabIcons: Record<string, string> = {
  HomeTab: '🏠',
  SearchTab: '🔍',
  LibraryTab: '📚',
  PremiumTab: '⭐',
};

function TabIcon({ routeName, focused }: { routeName: string; focused: boolean }) {
  return (
    <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>
      {tabIcons[routeName] || '●'}
    </Text>
  );
}

function TabLabel({ routeName, focused }: { routeName: string; focused: boolean }) {
  const labels: Record<string, string> = {
    HomeTab: 'Home',
    SearchTab: 'Search',
    LibraryTab: 'Library',
    PremiumTab: 'Premium',
  };
  return (
    <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
      {labels[routeName] || routeName}
    </Text>
  );
}

function MiniPlayerBar() {
  const { currentTrack, state, isMiniPlayer, pause, resume } = usePlayerStore();
  const navigation = useNavigation<NativeStackNavigationProp<any>>();

  if (!currentTrack || !isMiniPlayer) return null;

  return (
    <Pressable
      onPress={() => navigation.navigate('Player')}
      style={styles.miniPlayer}
    >
      <View style={styles.miniProgress} />
      <View style={styles.miniContent}>
        <View style={styles.miniArtwork}>
          <Text style={styles.miniArtworkText}>M</Text>
        </View>
        <View style={styles.miniInfo}>
          <Text style={styles.miniTitle} numberOfLines={1}>{currentTrack.title}</Text>
          <Text style={styles.miniArtist} numberOfLines={1}>{currentTrack.artist}</Text>
        </View>
        <Pressable
          onPress={(e) => { e.stopPropagation(); state === 'playing' ? pause() : resume(); }}
          style={styles.miniPlayBtn}
        >
          <Text style={styles.miniPlayIcon}>{state === 'playing' ? '⏸' : '▶️'}</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

function MainTabs() {
  const { currentTrack, isMiniPlayer } = usePlayerStore();
  return (
    <View style={styles.tabContainer}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: [
            styles.tabBar,
            currentTrack && isMiniPlayer && { height: 0, overflow: 'hidden', padding: 0 },
          ],
          tabBarShowLabel: true,
          tabBarLabel: ({ focused }) => <TabLabel routeName={route.name} focused={focused} />,
          tabBarIcon: ({ focused }) => <TabIcon routeName={route.name} focused={focused} />,
        })}
      >
        <Tab.Screen name="HomeTab" component={HomeStack} />
        <Tab.Screen name="SearchTab" component={SearchStack} />
        <Tab.Screen name="LibraryTab" component={LibraryStack} />
        <Tab.Screen name="PremiumTab" component={PremiumScreen} />
      </Tab.Navigator>
      <MiniPlayerBar />
    </View>
  );
}

const RootStack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_bottom' }}>
      <RootStack.Screen name="Tabs" component={MainTabs} />
      <RootStack.Screen
        name="Player"
        component={PlayerScreen}
        options={{ animation: 'slide_from_bottom' }}
      />
    </RootStack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabContainer: { flex: 1 },
  tabBar: {
    backgroundColor: '#0a0a0a',
    borderTopColor: '#2a2c2d',
    borderTopWidth: 1,
    height: 60,
    paddingBottom: 6,
    paddingTop: 6,
  },
  tabIcon: { fontSize: 20, opacity: 0.5 },
  tabIconActive: { opacity: 1 },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.5,
    color: '#8e9192',
  },
  tabLabelActive: { color: '#ffffff' },

  miniPlayer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surfaceContainer,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
  },
  miniProgress: {
    height: 2,
    backgroundColor: colors.emerald[600],
    width: '35%',
  },
  miniContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    paddingBottom: 28,
  },
  miniArtwork: {
    width: 44,
    height: 44,
    borderRadius: 4,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  miniArtworkText: { color: colors.onSurfaceVariant, fontSize: 18, fontWeight: '800' },
  miniInfo: { flex: 1, marginRight: 12 },
  miniTitle: { color: colors.foreground, fontSize: 14, fontWeight: '600' },
  miniArtist: { color: colors.onSurfaceVariant, fontSize: 12, marginTop: 1 },
  miniPlayBtn: { padding: 8 },
  miniPlayIcon: { fontSize: 24 },
});
