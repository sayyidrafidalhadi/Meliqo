import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ label, title, subtitle }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      {label && (
        <View style={styles.labelRow}>
          <View style={styles.line} />
          <Text style={styles.label}>{label}</Text>
        </View>
      )}
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 24 },
  labelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  line: { width: 24, height: 1, backgroundColor: colors.onSurfaceVariant, marginRight: 10 },
  label: {
    color: colors.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 2.2,
    textTransform: 'uppercase',
  },
  title: {
    color: colors.foreground,
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.7,
    lineHeight: 32,
  },
  subtitle: {
    color: colors.onSurfaceVariant,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 4,
  },
});
