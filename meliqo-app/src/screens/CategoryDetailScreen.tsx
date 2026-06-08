import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
import { SectionHeader, ContentCard } from '../components';
import { featuredPlaylists } from '../constants/content';
import type { Category } from '../types/content';

interface Props {
  route: { params: { category: Category } };
  navigation: any;
}

export default function CategoryDetailScreen({ route, navigation }: Props) {
  const { category } = route.params;
  const items = featuredPlaylists.filter((p) => p.category === category.id);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <SectionHeader
          label={category.sub}
          title={category.title}
          subtitle={category.body}
        />

        <Text style={styles.count}>
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </Text>

        <View style={styles.list}>
          {items.map((item) => (
            <ContentCard
              key={item.id}
              item={item as any}
              onPress={() => navigation.navigate('Player', { track: item })}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { padding: 20, paddingBottom: 100 },
  count: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 20,
  },
  list: { gap: 16 },
});
