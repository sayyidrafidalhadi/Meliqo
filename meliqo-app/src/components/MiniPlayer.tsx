import { Pressable, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { usePlayerStore } from '../store/playerStore';

export default function MiniPlayer({ onPress }: { onPress: () => void }) {
  const { currentTrack, state, pause, resume, isMiniPlayer } = usePlayerStore();

  if (!currentTrack || !isMiniPlayer) return null;

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <View style={styles.progress} />
      <View style={styles.content}>
        <View style={styles.artwork}>
          <Text style={styles.artworkText}>M</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>{currentTrack.title}</Text>
          <Text style={styles.artist} numberOfLines={1}>{currentTrack.artist}</Text>
        </View>
        <Pressable onPress={state === 'playing' ? pause : resume} style={styles.playBtn}>
          <Text style={styles.playIcon}>{state === 'playing' ? '⏸' : '▶️'}</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surfaceContainer,
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    paddingBottom: 20,
  },
  progress: { height: 2, backgroundColor: colors.emerald[600], width: '40%' },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  artwork: {
    width: 44,
    height: 44,
    borderRadius: 4,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  artworkText: { color: colors.onSurfaceVariant, fontSize: 18, fontWeight: '800' },
  info: { flex: 1, marginRight: 12 },
  title: {
    color: colors.foreground,
    fontSize: 14,
    fontWeight: '600',
  },
  artist: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    marginTop: 1,
  },
  playBtn: { padding: 8 },
  playIcon: { fontSize: 24 },
});
