import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { halalPrinciples, tags } from '../constants/content';
import { SectionHeader, PrincipleCard, HalalTag } from '../components';

export default function HalalStandardScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <SectionHeader
          label="Curated experience"
          title="The Halal Music Standard."
          subtitle="Every track on Meliqo passes through a two-stage filter: scholarly review and audio engineering. If it compromises your values or your ears, it does not belong here."
        />

        <View style={styles.bodySection}>
          <Text style={styles.bodyText}>
            Nasheeds, recitations, ambient soundscapes — all curated through a lens
            that honours Islamic tradition without sacrificing modern production values.
          </Text>
          <Text style={styles.bodySub}>
            Our panel is made of people who read the Quran daily, listen to the adhan,
            and believe your playlist should feel like an extension of your practice — not an
            escape from it.
          </Text>
        </View>

        <View style={styles.grid}>
          {halalPrinciples.map((p) => (
            <View key={p.title} style={styles.gridItem}>
              <PrincipleCard principle={p} />
            </View>
          ))}
        </View>

        <HalalTag tags={tags} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 100 },

  bodySection: { marginBottom: 24, gap: 12 },
  bodyText: {
    color: colors.onSurfaceVariant,
    fontSize: 15,
    lineHeight: 24,
  },
  bodySub: {
    color: colors.onSurfaceVariant,
    fontSize: 13,
    lineHeight: 22,
  },

  grid: { gap: 12, marginBottom: 24 },
  gridItem: {},
});
