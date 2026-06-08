import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme';
import { usePlayerStore } from '../store/playerStore';
import type { Track } from '../types/content';

interface Props {
  route?: { params: { track?: Track } };
  navigation?: any;
}

export default function PlayerScreen({ route }: Props) {
  const {
    currentTrack, state, position, duration,
    pause, resume, next, previous, seek,
    isMiniPlayer, toggleMiniPlayer,
  } = usePlayerStore();

  const track = currentTrack;

  if (!track) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🎵</Text>
          <Text style={styles.emptyTitle}>No track selected</Text>
          <Text style={styles.emptyDesc}>Browse your library and pick something to play</Text>
        </View>
      </SafeAreaView>
    );
  }

  const progress = duration > 0 ? position / duration : 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={['#1a1a1a', '#000']} style={StyleSheet.absoluteFill} />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={toggleMiniPlayer}>
            <Text style={styles.downArrow}>▾</Text>
          </Pressable>
          <Text style={styles.headerTitle}>NOW PLAYING</Text>
          <View style={styles.headerRight} />
        </View>

        {/* Artwork */}
        <View style={styles.artworkContainer}>
          <View style={styles.artwork}>
            {track.artwork ? (
              <Image source={{ uri: track.artwork }} style={styles.artworkImage} />
            ) : (
              <LinearGradient
                colors={[colors.surfaceContainerHigh, colors.surface]}
                style={styles.artworkPlaceholder}
              >
                <Text style={styles.artworkText}>M</Text>
              </LinearGradient>
            )}
          </View>
        </View>

        {/* Track Info */}
        <View style={styles.info}>
          <Text style={styles.trackTitle} numberOfLines={1}>{track.title}</Text>
          <Text style={styles.trackArtist} numberOfLines={1}>{track.artist}</Text>
        </View>

        {/* Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
            <View style={[styles.progressThumb, { left: `${progress * 100}%` }]} />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.progressTime}>{formatTime(position)}</Text>
            <Text style={styles.progressTime}>{formatTime(duration)}</Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <Pressable onPress={previous}>
            <Text style={styles.controlIcon}>⏮</Text>
          </Pressable>
          <Pressable
            onPress={state === 'playing' ? pause : resume}
            style={styles.playButton}
          >
            <Text style={styles.playIcon}>
              {state === 'loading' ? '⏳' : state === 'playing' ? '⏸' : '▶️'}
            </Text>
          </Pressable>
          <Pressable onPress={next}>
            <Text style={styles.controlIcon}>⏭</Text>
          </Pressable>
        </View>

        {/* Extra Controls */}
        <View style={styles.extras}>
          <Text style={styles.extraIcon}>♡</Text>
          <Text style={styles.extraIcon}>⤓</Text>
          <Text style={styles.extraIcon}>⋯</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, paddingHorizontal: 24 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  downArrow: { color: colors.onSurfaceVariant, fontSize: 28 },
  headerTitle: {
    color: colors.onSurfaceVariant,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },
  headerRight: { width: 28 },

  artworkContainer: { alignItems: 'center', paddingVertical: 20 },
  artwork: {
    width: 280,
    height: 280,
    borderRadius: 8,
    overflow: 'hidden',
  },
  artworkImage: { width: '100%', height: '100%' },
  artworkPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  artworkText: { color: colors.onSurfaceVariant, fontSize: 80, fontWeight: '900' },

  info: { alignItems: 'center', marginBottom: 24 },
  trackTitle: {
    color: colors.foreground,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  trackArtist: {
    color: colors.onSurfaceVariant,
    fontSize: 15,
  },

  progressContainer: { marginBottom: 24 },
  progressBar: {
    height: 4,
    backgroundColor: colors.outlineVariant,
    borderRadius: 2,
    position: 'relative',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.foreground,
    borderRadius: 2,
  },
  progressThumb: {
    position: 'absolute',
    top: -4,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.foreground,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressTime: {
    color: colors.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 40,
    marginBottom: 32,
  },
  controlIcon: { color: colors.onSurfaceVariant, fontSize: 28 },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.foreground,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: { fontSize: 32 },

  extras: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 48,
  },
  extraIcon: { color: colors.onSurfaceVariant, fontSize: 24 },

  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
  emptyIcon: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { color: colors.foreground, fontSize: 20, fontWeight: '700', marginBottom: 8 },
  emptyDesc: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
  },
});
