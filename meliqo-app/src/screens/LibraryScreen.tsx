import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme';
import { usePlayerStore } from '../store/playerStore';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Nav = NativeStackNavigationProp<any>;

const emptySections = [
  { title: 'Recently Played', icon: '⏱️', desc: 'Your listening history will appear here' },
  { title: 'Your Playlists', icon: '📋', desc: 'Create playlists to organize your favorites' },
  { title: 'Downloads', icon: '⬇️', desc: 'Download tracks for offline listening' },
  { title: 'Favourites', icon: '❤️', desc: 'Tap the heart icon to save your favourite tracks' },
];

export default function LibraryScreen() {
  const navigation = useNavigation<Nav>();
  const { currentTrack } = usePlayerStore();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Library</Text>
          <Pressable style={styles.createBtn}>
            <Text style={styles.createBtnText}>+ New Playlist</Text>
          </Pressable>
        </View>

        {currentTrack && (
          <Pressable
            style={styles.nowPlaying}
            onPress={() => navigation.navigate('Player', { track: currentTrack })}
          >
            <View style={styles.npArtwork}>
              <Text style={styles.npArtworkText}>M</Text>
            </View>
            <View style={styles.npInfo}>
              <Text style={styles.npTitle}>Now Playing</Text>
              <Text style={styles.npTrack} numberOfLines={1}>{currentTrack.title}</Text>
            </View>
            <Text style={styles.npArrow}>▶</Text>
          </Pressable>
        )}

        {emptySections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>{section.icon}</Text>
              <Text style={styles.emptyDesc}>{section.desc}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingBottom: 100 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  title: { color: colors.foreground, fontSize: 28, fontWeight: '800', letterSpacing: -0.7 },
  createBtn: {
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  createBtnText: { color: colors.foreground, fontSize: 11, fontWeight: '600' },

  nowPlaying: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainer,
    padding: 12,
    marginHorizontal: 20,
    marginBottom: 24,
  },
  npArtwork: {
    width: 48, height: 48,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 12,
  },
  npArtworkText: { color: colors.onSurfaceVariant, fontSize: 20, fontWeight: '800' },
  npInfo: { flex: 1 },
  npTitle: { color: colors.onSurfaceVariant, fontSize: 11, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 1 },
  npTrack: { color: colors.foreground, fontSize: 14, fontWeight: '600', marginTop: 2 },
  npArrow: { color: colors.onSurfaceVariant, fontSize: 18 },

  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: {
    color: colors.foreground,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  emptyState: {
    backgroundColor: colors.transparent.black70,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    padding: 24,
    alignItems: 'center',
  },
  emptyIcon: { fontSize: 32, marginBottom: 8 },
  emptyDesc: {
    color: colors.onSurfaceVariant,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
});
