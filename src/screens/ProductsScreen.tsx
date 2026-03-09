import React, { useState, useMemo, useEffect } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, TextInput, Image, Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { PRODUCT_IMAGES } from '../data/productImages';
import { useAppTheme } from '../hooks/useAppTheme';
import { useTranslation } from '../hooks/useTranslation';
import { Typography, Spacing, Radius } from '../theme';

const { width } = Dimensions.get('window');

const SCREEN_LABELS: Record<string, string> = {
  en: 'Our Products', zh: '我们的产品', ar: 'منتجاتنا', fr: 'Nos Produits',
};
const ALL_LABELS: Record<string, string> = {
  en: 'All', zh: '全部', ar: 'الكل', fr: 'Tous',
};

export default function ProductsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const C = useAppTheme();
  const { t, locale } = useTranslation();

  const [selectedCat, setSelectedCat] = useState<string | null>(
    route.params?.categoryId ?? null
  );
  const [search, setSearch] = useState('');

  // ← KEY FIX: react to param changes from HomeScreen navigation
  useEffect(() => {
    if (route.params?.categoryId !== undefined) {
      setSelectedCat(route.params.categoryId);
    }
  }, [route.params?.categoryId]);

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (!p.isPublished) return false;
      if (selectedCat && p.categoryId !== selectedCat) return false;
      if (search.trim().length > 1) {
        const q = search.toLowerCase();
        return (
          p.name.en.toLowerCase().includes(q) ||
          p.activeIngredient?.toLowerCase().includes(q) ||
          p.cropsTags.some(c => c.includes(q)) ||
          p.pestTags.some(c => c.includes(q))
        );
      }
      return true;
    });
  }, [selectedCat, search]);

  const allCategories = [
    {
      id: null as any,
      name: { en: ALL_LABELS.en, zh: ALL_LABELS.zh, ar: ALL_LABELS.ar, fr: ALL_LABELS.fr },
      icon: '🌿',
    },
    ...CATEGORIES,
  ];

  const s = makeStyles(C);

  return (
    <View style={s.container}>

      {/* Header */}
      <View style={s.header}>
        <Text style={s.headerTitle}>{SCREEN_LABELS[locale] ?? SCREEN_LABELS.en}</Text>
        <View style={s.headerBadge}>
          <Text style={s.headerBadgeText}>{filtered.length} products</Text>
        </View>
      </View>

      {/* Search */}
      <View style={s.searchRow}>
        <View style={s.searchBox}>
          <Text style={s.searchIcon}>🔍</Text>
          <TextInput
            style={s.searchInput}
            placeholder={
              locale === 'zh' ? '搜索产品…' :
              locale === 'ar' ? 'بحث…' :
              locale === 'fr' ? 'Rechercher…' :
              'Search products…'
            }
            placeholderTextColor={C.textMuted}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={{ color: C.textMuted, fontSize: 16, paddingHorizontal: 4 }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category Filter Chips */}
      <View style={s.filterWrap}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={allCategories}
          keyExtractor={item => item.id ?? 'all'}
          contentContainerStyle={s.filterList}
          renderItem={({ item }) => {
            const active = selectedCat === item.id;
            return (
              <TouchableOpacity
                style={[s.chip, active && s.chipActive]}
                onPress={() => setSelectedCat(item.id)}
                activeOpacity={0.7}
              >
                <Text style={s.chipIcon}>{(item as any).icon}</Text>
                <Text style={[s.chipText, active && s.chipTextActive]}>
                  {t(item.name as any)}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Product Grid */}
      <FlatList
        data={filtered}
        keyExtractor={p => p.id}
        numColumns={2}
        columnWrapperStyle={s.row}
        contentContainerStyle={s.grid}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={s.empty}>
            <Text style={s.emptyIcon}>🔍</Text>
            <Text style={s.emptyText}>No products found</Text>
          </View>
        }
        renderItem={({ item: p }) => {
          const cat = CATEGORIES.find(c => c.id === p.categoryId);
          return (
            <TouchableOpacity
              style={s.card}
              onPress={() => navigation.navigate('ProductDetail', { productId: p.id })}
              activeOpacity={0.85}
            >
              <View style={s.cardImageWrap}>
                <Image
                  source={PRODUCT_IMAGES[p.id]}
                  style={s.cardImage}
                  resizeMode="contain"
                />
              </View>
              <View style={s.cardBody}>
                <Text style={s.cardCat}>{cat?.icon} {cat && t(cat.name)}</Text>
                <Text style={s.cardName} numberOfLines={2}>{t(p.name)}</Text>
                {p.activeIngredient && (
                  <Text style={s.cardAI} numberOfLines={2}>{p.activeIngredient}</Text>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
}

function makeStyles(C: any) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: C.bg },
    header: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
      paddingHorizontal: Spacing.base, paddingTop: 52, paddingBottom: Spacing.sm,
      backgroundColor: C.bgCard, borderBottomWidth: 1, borderBottomColor: C.border,
    },
    headerTitle: { fontSize: Typography.xl, fontWeight: '800', color: C.textPrimary },
    headerBadge: {
      backgroundColor: C.primary, borderRadius: Radius.full,
      paddingHorizontal: Spacing.sm, paddingVertical: 3,
    },
    headerBadgeText: { fontSize: Typography.sm, color: '#ffffff', fontWeight: '600' },
    searchRow: {
      padding: Spacing.base, paddingBottom: Spacing.sm,
      backgroundColor: C.bgCard,
    },
    searchBox: {
      flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
      backgroundColor: C.bg, borderRadius: Radius.xl,
      paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
      borderWidth: 1, borderColor: C.border,
    },
    searchIcon: { fontSize: 15 },
    searchInput: {
      flex: 1, fontSize: Typography.base,
      color: C.textPrimary, paddingVertical: 0,
    },
    filterWrap: { backgroundColor: C.bgCard, paddingBottom: Spacing.sm },
    filterList: { paddingHorizontal: Spacing.base, gap: Spacing.sm },
    chip: {
      flexDirection: 'row', alignItems: 'center', gap: 5,
      paddingHorizontal: Spacing.md, paddingVertical: 8,
      borderRadius: Radius.full, backgroundColor: C.bg,
      borderWidth: 1.5, borderColor: C.border,
    },
    chipActive: {
      backgroundColor: C.primary,
      borderColor: C.primary,
    },
    chipIcon: { fontSize: 14 },
    chipText: { fontSize: Typography.sm, fontWeight: '600', color: C.textSecondary },
    chipTextActive: { color: '#ffffff' },
    grid: { padding: Spacing.base, paddingBottom: 100 },
    row: { gap: Spacing.base, marginBottom: Spacing.base },
    card: {
      width: (width - Spacing.base * 2 - Spacing.base) / 2,
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      overflow: 'hidden', borderWidth: 1, borderColor: C.border,
      shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
    },
    cardImageWrap: {
      width: '100%', height: 140,
      backgroundColor: C.bgSurface,
      alignItems: 'center', justifyContent: 'center',
      padding: Spacing.sm,
    },
    cardImage: { width: '90%', height: '90%' },
    cardBody: { padding: Spacing.md, gap: 4 },
    cardCat: { fontSize: Typography.xs, color: C.accent, fontWeight: '700' },
    cardName: {
      fontSize: Typography.sm, fontWeight: '700',
      color: C.textPrimary, lineHeight: 18,
    },
    cardAI: { fontSize: 10, color: C.textMuted, lineHeight: 14 },
    empty: { alignItems: 'center', paddingVertical: 80, gap: Spacing.base },
    emptyIcon: { fontSize: 48, opacity: 0.3 },
    emptyText: { fontSize: Typography.base, color: C.textMuted },
  });
}