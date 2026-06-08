import { Pressable, View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import type { Category } from '../types/content';

interface CategoryCardProps {
  category: Category;
  onPress: () => void;
}

const iconMap: Record<string, string> = {
  book: '📖',
  mic: '🎤',
  podcast: '🎙️',
  waves: '🌊',
  people: '👶',
  library: '📚',
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>{iconMap[category.icon] || '🎵'}</Text>
        <Text style={styles.sub}>{category.sub}</Text>
      </View>
      <Text style={styles.title}>{category.title}</Text>
      <Text style={styles.body} numberOfLines={3}>{category.body}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.transparent.black70,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    padding: 20,
    flex: 1,
    minHeight: 160,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  icon: { fontSize: 24 },
  sub: {
    color: colors.onSurfaceVariant,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.1 * 10,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.foreground,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.02 * 20,
    marginBottom: 10,
  },
  body: {
    color: colors.onSurfaceVariant,
    fontSize: 13,
    lineHeight: 20,
  },
});
