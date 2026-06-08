import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { plans } from '../constants/pricing';
import { SectionHeader } from '../components';

function PricingCard({
  plan,
  recommended,
}: {
  plan: typeof plans.free;
  recommended?: boolean;
}) {
  return (
    <View style={[styles.card, recommended && styles.cardPremium]}>
      {recommended && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Recommended</Text>
        </View>
      )}
      <Text style={[styles.planName, recommended && styles.textInverse]}>
        {plan.name}
      </Text>
      <View style={styles.priceRow}>
        <Text style={[styles.price, recommended && styles.textInverse]}>
          {plan.currency}{plan.price}
        </Text>
        <Text style={[styles.period, recommended && { color: colors.onSurfaceVariant }]}>
          {plan.period}
        </Text>
      </View>
      <Text style={[styles.description, recommended && { color: colors.onSurface }]}>
        {plan.description}
      </Text>
      <View style={styles.featureList}>
        {plan.features.map((f) => (
          <View key={f.label} style={styles.featureRow}>
            <Text style={[styles.featureLabel, recommended && { color: colors.onSurfaceVariant }]}>
              {f.label}
            </Text>
            <Text style={[styles.featureValue, recommended && styles.textInverse]}>
              {f.value}
            </Text>
          </View>
        ))}
      </View>
      <Pressable style={[styles.cta, recommended && styles.ctaPremium]}>
        <Text style={[styles.ctaText, recommended && { color: colors.foreground }]}>
          {recommended ? 'Upgrade Now' : 'Get Started Free'}
        </Text>
      </Pressable>
    </View>
  );
}

export default function PremiumScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <SectionHeader label="Pricing" title="Choose your fidelity." />

        <View style={styles.plans}>
          <PricingCard plan={plans.free} />
          <PricingCard plan={plans.premium} recommended />
        </View>

        <View style={styles.mission}>
          <Text style={styles.missionTitle}>Your money funds curation.</Text>
          <Text style={styles.missionDesc}>
            Every subscription directly supports scholars, reciters, and the curators who
            ensure every track meets the Halal Music Standard.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 100 },

  plans: { gap: 16, marginBottom: 32 },

  card: {
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    padding: 24,
    backgroundColor: colors.transparent.black70,
  },
  cardPremium: {
    backgroundColor: colors.foreground,
    borderColor: colors.foreground,
  },
  textInverse: { color: colors.background },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: colors.background,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  badgeText: {
    color: colors.foreground,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  planName: {
    color: colors.onSurfaceVariant,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4, marginBottom: 4 },
  price: {
    color: colors.foreground,
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: -1,
  },
  period: {
    color: colors.onSurfaceVariant,
    fontSize: 13,
    fontWeight: '500',
  },
  description: {
    color: colors.onSurfaceVariant,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 24,
    marginTop: 8,
  },

  featureList: { gap: 12, marginBottom: 24 },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: colors.outlineVariant,
    paddingBottom: 10,
  },
  featureLabel: { color: colors.onSurfaceVariant, fontSize: 13, fontWeight: '500' },
  featureValue: { color: colors.foreground, fontSize: 13, fontWeight: '700' },

  cta: {
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    paddingVertical: 14,
    alignItems: 'center',
  },
  ctaPremium: {
    backgroundColor: colors.background,
    borderColor: colors.background,
  },
  ctaText: {
    color: colors.foreground,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },

  mission: {
    borderTopWidth: 1,
    borderTopColor: colors.outlineVariant,
    paddingTop: 24,
  },
  missionTitle: {
    color: colors.foreground,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  missionDesc: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
    lineHeight: 22,
  },
});
