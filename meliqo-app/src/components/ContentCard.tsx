import { Pressable, View, Text, StyleSheet, Image } from 'react-native';
import { colors } from '../theme';
import type { Track, Playlist } from '../types/content';

interface ContentCardProps {
  item: Track | Playlist;
  onPress: () => void;
}

export default function ContentCard({ item, onPress }: ContentCardProps) {
  const isTrack = 'artist' in item;
  const title = item.title;
  const subtitle = isTrack ? (item as Track).artist : (item as Playlist).description;

  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.artwork}>
        {item.artwork ? (
          <Image source={{ uri: item.artwork }} style={styles.image} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>M</Text>
          </View>
        )}
      </View>
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: 160, marginRight: 12 },
  artwork: {
    width: 160, height: 160,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 10,
    backgroundColor: colors.surfaceContainer,
  },
  image: { width: '100%', height: '100%' },
  placeholder: {
    flex: 1,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: {
    color: colors.onSurfaceVariant,
    fontSize: 40,
    fontWeight: '800',
  },
  title: {
    color: colors.foreground,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  subtitle: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
  },
});
