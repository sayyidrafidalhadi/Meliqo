import { ScrollView, View, Text, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme';
import { categories } from '../constants/content';
import { CategoryCard, SectionHeader } from '../components';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Nav = NativeStackNavigationProp<any>;

export default function SearchScreen() {
  const navigation = useNavigation<Nav>();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.brand}>Meliqo</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search nasheeds, qaris, podcasts..."
            placeholderTextColor={colors.onSurfaceVariant}
          />
        </View>

        <SectionHeader
          label="The library"
          title="Six worlds. One library."
          subtitle="From the Quran to the morning nasheed to a deep-focus ambient track — Meliqo holds the full spectrum of halal audio."
        />

        <View style={styles.grid}>
          {categories.map((cat) => (
            <View key={cat.id} style={styles.gridItem}>
              <CategoryCard
                category={cat}
                onPress={() => navigation.navigate('CategoryDetail', { category: cat })}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingBottom: 100 },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  brand: {
    color: colors.foreground,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: colors.foreground,
    fontSize: 14,
  },
  grid: { paddingHorizontal: 20, gap: 12 },
  gridItem: { marginBottom: 4 },
});
