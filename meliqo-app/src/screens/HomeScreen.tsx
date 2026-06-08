import { ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme';
import { featuredPlaylists, quickPicks } from '../constants/content';
import { ContentCard, SectionHeader, StatsBar } from '../components';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Nav = NativeStackNavigationProp<any>;

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {/* Logo & Brand */}
        <View style={styles.brandRow}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>M</Text>
          </View>
          <Text style={styles.brandName}>Meliqo</Text>
        </View>

        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroLabel}>Digital purity</Text>
          <Text style={styles.heroTitle}>
            Audio built for{'\n'}
            <Text style={styles.heroItalic}>something deeper</Text>
            {'\n'}than entertainment.
          </Text>
          <Text style={styles.heroBody}>
            Every note, recitation, and silence curated for the listener who expects more
            from their audio — ethically sourced, spiritually grounded, masterfully engineered.
          </Text>
          <View style={styles.heroActions}>
            <Pressable
              style={styles.primaryBtn}
              onPress={() => navigation.navigate('Premium')}
            >
              <Text style={styles.primaryBtnText}>Join the waitlist</Text>
            </Pressable>
            <Pressable
              style={styles.secondaryBtn}
              onPress={() => navigation.navigate('HalalStandard')}
            >
              <Text style={styles.secondaryBtnText}>See the standard</Text>
            </Pressable>
          </View>
          <View style={styles.heroMeta}>
            <View style={styles.avatars}>
              {[0, 1, 2, 3].map((i) => (
                <View key={i} style={[styles.avatar, { zIndex: 4 - i }]}>
                  <LinearGradient colors={['#fff', '#71717a']} style={StyleSheet.absoluteFill} />
                </View>
              ))}
            </View>
            <Text style={styles.metaText}>
              <Text style={styles.metaBold}>50,000+</Text> listeners
            </Text>
            <View style={styles.metaDivider} />
            <Text style={styles.metaText}>4.9 ★ rating</Text>
            <View style={styles.metaDivider} />
            <Text style={styles.metaText}>24-bit lossless</Text>
          </View>
        </View>

        {/* Stats */}
        <StatsBar />

        {/* Featured */}
        <View style={styles.section}>
          <SectionHeader
            label="Curated for you"
            title="Featured Playlists"
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {featuredPlaylists.map((item) => (
              <ContentCard
                key={item.id}
                item={item as any}
                onPress={() => navigation.navigate('Player', { track: item as any })}
              />
            ))}
          </ScrollView>
        </View>

        {/* Quick Picks */}
        <View style={styles.section}>
          <SectionHeader
            label="Listen again"
            title="Quick Picks"
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {quickPicks.map((item) => (
              <ContentCard
                key={item.id}
                item={item as any}
                onPress={() => navigation.navigate('Player', { track: item as any })}
              />
            ))}
          </ScrollView>
        </View>

        {/* Categories preview */}
        <View style={styles.section}>
          <SectionHeader
            label="Explore"
            title="Browse Categories"
            subtitle="Six worlds. One library."
          />
          <Pressable
            style={styles.categoryBtn}
            onPress={() => navigation.navigate('SearchTab')}
          >
            <Text style={styles.categoryBtnText}>Explore all categories →</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingBottom: 100 },
  brandRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 12 },
  logo: {
    width: 40, height: 40,
    backgroundColor: colors.foreground,
    alignItems: 'center', justifyContent: 'center',
    marginRight: 10,
  },
  logoText: { color: colors.background, fontSize: 22, fontWeight: '900' },
  brandName: { color: colors.foreground, fontSize: 18, fontWeight: '700' },

  hero: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  heroLabel: {
    color: colors.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  heroTitle: {
    color: colors.foreground,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1,
    lineHeight: 38,
    marginBottom: 16,
  },
  heroItalic: {
    color: colors.onSurfaceVariant,
    fontWeight: '300',
    fontStyle: 'italic',
  },
  heroBody: {
    color: colors.onSurfaceVariant,
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 24,
  },
  heroActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  primaryBtn: {
    backgroundColor: colors.foreground,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  primaryBtnText: {
    color: colors.background,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  secondaryBtn: {
    borderWidth: 1,
    borderColor: colors.transparent.white20,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  secondaryBtnText: {
    color: colors.foreground,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  heroMeta: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 12 },
  avatars: { flexDirection: 'row' },
  avatar: {
    width: 24, height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.background,
    marginRight: -6,
    overflow: 'hidden',
  },
  metaText: { color: colors.onSurfaceVariant, fontSize: 11, fontWeight: '500' },
  metaBold: { color: colors.foreground, fontWeight: '700' },
  metaDivider: { width: 1, height: 14, backgroundColor: colors.outlineVariant },

  section: { paddingTop: 20, paddingLeft: 20 },
  categoryBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  categoryBtnText: {
    color: colors.foreground,
    fontSize: 12,
    fontWeight: '600',
  },
});
