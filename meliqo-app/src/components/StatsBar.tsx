import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { stats } from '../constants/stats';

export default function StatsBar() {
  return (
    <View style={styles.container}>
      {stats.map((s) => (
        <View key={s.label} style={styles.stat}>
          <Text style={styles.value}>{s.value.toLocaleString()}{s.suffix}</Text>
          <Text style={styles.label}>{s.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  stat: { alignItems: 'flex-start' },
  value: {
    color: colors.foreground,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: -0.03 * 32,
    marginBottom: 4,
  },
  label: {
    color: colors.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
});
