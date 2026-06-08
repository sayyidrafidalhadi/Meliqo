import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import type { HalalPrinciple } from '../types/content';

interface PrincipleCardProps {
  principle: HalalPrinciple;
}

const iconMap: Record<string, string> = {
  mic: '🎤',
  book: '📖',
  shield: '🛡️',
  globe: '🌍',
  headphones: '🎧',
  sparkles: '✨',
};

export default function PrincipleCard({ principle }: PrincipleCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.icon}>{iconMap[principle.icon] || '✅'}</Text>
        <Text style={styles.title}>{principle.title}</Text>
      </View>
      <Text style={styles.body}>{principle.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.transparent.black70,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    padding: 20,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 10 },
  icon: { fontSize: 20 },
  title: {
    color: colors.foreground,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  body: {
    color: colors.onSurfaceVariant,
    fontSize: 13,
    lineHeight: 20,
  },
});
