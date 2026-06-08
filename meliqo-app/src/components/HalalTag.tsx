import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

interface HalalTagProps {
  tags: string[];
}

export default function HalalTag({ tags }: HalalTagProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Every release labelled</Text>
      <View style={styles.row}>
        {tags.map((tag) => (
          <View key={tag} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingVertical: 20 },
  heading: {
    color: colors.foreground,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: {
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagText: {
    color: colors.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
  },
});
