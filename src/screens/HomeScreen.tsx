import React, { useState, useMemo } from 'react';
import {
  View, Text, ScrollView, TextInput,
  TouchableOpacity, StyleSheet, Dimensions, Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { PRODUCT_IMAGES } from '../data/productImages';
import { useAppTheme } from '../hooks/useAppTheme';
import { useTranslation } from '../hooks/useTranslation';
import { Typography, Spacing, Radius } from '../theme';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState('');
  const C = useAppTheme();
  const { t } = useTranslation();

  const searchResults = useMemo(() => {
    if (!search.trim() || search.length < 2) return [];
    const q = search.toLowerCase();
    return PRODUCTS.filter(p =>
      p.name.en.toLowerCase().includes(q) ||
      p.cropsTags.some(c => c.includes(q)) ||
      p.pestTags.some(c => c.includes(q))
    ).slice(0, 5);
  }, [search]);

  const s = makeStyles(C);

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={s.header}>
          <Image
            source={require('../../assets/logo.png')}
            style={s.logoImage}
            resizeMode="contain"
          />
          <View style={s.headerRight}>
            <TouchableOpacity
              style={s.quoteBtn}
              onPress={() => navigation.navigate('Quote')}
            >
              <Text style={s.quoteBtnText}>Get Quote</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={s.settingsBtn}
              onPress={() => navigation.navigate('Settings')}
            >
              <Text style={s.settingsBtnText}>⚙️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Hero */}
        <View style={s.hero}>
          <View style={s.heroBadge}>
            <Text style={s.heroBadgeDot}>●</Text>
            <Text style={s.heroBadgeText}>Certified Organic Solutions</Text>
          </View>
          <Text style={s.heroTitle}>Biological Crop{'\n'}Protection</Text>
          <Text style={s.heroSub}>
            Residue-safe, certified crop solutions designed for modern agriculture
          </Text>

          {/* Search */}
          <View style={s.searchBox}>
            <Text style={s.searchIcon}>🔍</Text>
            <TextInput
              style={s.searchInput}
              placeholder="Search products, crops, pests…"
              placeholderTextColor="rgba(255,255,255,0.6)"
              value={search}
              onChangeText={setSearch}
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16 }}>✕</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Search Dropdown */}
          {searchResults.length > 0 && (
            <View style={s.searchDropdown}>
              {searchResults.map(p => (
                <TouchableOpacity
                  key={p.id}
                  style={s.searchResult}
                  onPress={() => {
                    setSearch('');
                    navigation.navigate('Products', {
                      screen: 'ProductDetail',
                      params: { productId: p.id },
                    });
                  }}
                >
                  <Text style={s.searchResultName}>{t(p.name)}</Text>
                  <Text style={s.searchResultSub}>{p.activeIngredient}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={s.quickActions}>
          {[
            { icon: '🔬', label: 'Crop Finder', screen: 'Finder', bg: C.primary + '15' },
            { icon: '📋', label: 'Get Quote', screen: 'Quote', bg: C.accent + '15' },
            { icon: '📦', label: 'Offline', screen: 'Offline', bg: C.primary + '10' },
          ].map(item => (
            <TouchableOpacity
              key={item.label}
              style={s.quickAction}
              onPress={() => navigation.navigate(item.screen)}
            >
              <View style={[s.quickActionIconWrap, { backgroundColor: item.bg }]}>
                <Text style={s.quickActionIcon}>{item.icon}</Text>
              </View>
              <Text style={s.quickActionLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Certifications */}
        <View style={s.certsRow}>
          {['✅ OMRI', '✅ ECOCERT', '✅ ISO 9001', '✅ GMP'].map(cert => (
            <View key={cert} style={s.certBadge}>
              <Text style={s.certText}>{cert}</Text>
            </View>
          ))}
        </View>

        {/* Categories */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Product Categories</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Products', {
                screen: 'ProductsList',
                params: { categoryId: null },
              })}
            >
              <Text style={s.sectionLink}>View All →</Text>
            </TouchableOpacity>
          </View>
          <View style={s.categoriesGrid}>
            {CATEGORIES.map((cat, index) => (
              <TouchableOpacity
                key={cat.id}
                style={[s.categoryCard, index === 0 && s.categoryCardAccent]}
                onPress={() => navigation.navigate('Products', {
                  screen: 'ProductsList',
                  params: { categoryId: cat.id },
                })}
              >
                <Text style={s.categoryIcon}>{cat.icon}</Text>
                <Text style={[s.categoryName, index === 0 && s.categoryNameAccent]}>
                  {t(cat.name)}
                </Text>
                <Text style={[s.categoryCount, index === 0 && s.categoryCountAccent]}>
                  {PRODUCTS.filter(p => p.categoryId === cat.id).length} products
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Stats */}
        <View style={s.statsRow}>
          {[
            { value: '34+', label: 'Products', icon: '🌿' },
            { value: '4', label: 'Languages', icon: '🌍' },
            { value: 'GMP', label: 'Certified', icon: '✅' },
            { value: '15k', label: 'sqm Plant', icon: '🏭' },
          ].map(ss => (
            <View key={ss.label} style={s.stat}>
              <Text style={s.statIcon}>{ss.icon}</Text>
              <Text style={s.statValue}>{ss.value}</Text>
              <Text style={s.statLabel}>{ss.label}</Text>
            </View>
          ))}
        </View>

        {/* Featured Products */}
        <View style={s.section}>
          <View style={s.sectionHeader}>
            <Text style={s.sectionTitle}>Featured Products</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('Products', {
                screen: 'ProductsList',
                params: { categoryId: null },
              })}
            >
              <Text style={s.sectionLink}>View All →</Text>
            </TouchableOpacity>
          </View>
          <View style={s.productsGrid}>
            {PRODUCTS.slice(0, 4).map((p, index) => {
              const cat = CATEGORIES.find(c => c.id === p.categoryId);
              return (
                <TouchableOpacity
                  key={p.id}
                  style={s.productCard}
                  onPress={() => navigation.navigate('Products', {
                    screen: 'ProductDetail',
                    params: { productId: p.id },
                  })}
                >
                  {index === 0 && (
                    <View style={s.bestSellerBadge}>
                      <Text style={s.bestSellerText}>⭐ Best Seller</Text>
                    </View>
                  )}
                  <View style={s.productImageWrap}>
                    <Image
                      source={PRODUCT_IMAGES[p.id]}
                      style={s.productImage}
                      resizeMode="contain"
                    />
                  </View>
                  <View style={s.productInfo}>
                    <Text style={s.productCat}>{cat?.icon} {cat && t(cat.name)}</Text>
                    <Text style={s.productName} numberOfLines={2}>{t(p.name)}</Text>
                    {p.activeIngredient && (
                      <Text style={s.productAI} numberOfLines={1}>{p.activeIngredient}</Text>
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* CTA Banner */}
        <View style={s.ctaBanner}>
          <Text style={s.ctaTitle}>Ready to Transform Your Crop Management?</Text>
          <Text style={s.ctaSub}>Partner with Kriya for premium organic solutions</Text>
          <TouchableOpacity
            style={s.ctaBtn}
            onPress={() => navigation.navigate('Quote')}
          >
            <Text style={s.ctaBtnText}>Contact Our Team →</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function makeStyles(C: any) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: C.bg },
    header: {
      flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
      paddingHorizontal: Spacing.base, paddingTop: 50, paddingBottom: Spacing.sm,
      backgroundColor: C.bgCard, borderBottomWidth: 1, borderBottomColor: C.border,
    },
    logoImage: { height: 40, width: 120 },
    headerRight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
    quoteBtn: {
      backgroundColor: C.accent, borderRadius: Radius.full,
      paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm,
    },
    quoteBtnText: { color: '#ffffff', fontWeight: '700', fontSize: Typography.sm },
    settingsBtn: {
      width: 38, height: 38, borderRadius: 19,
      backgroundColor: C.bgSurface, alignItems: 'center', justifyContent: 'center',
      borderWidth: 1, borderColor: C.border,
    },
    settingsBtnText: { fontSize: 18 },
    hero: {
      backgroundColor: C.primary,
      padding: Spacing.base, paddingTop: Spacing.xl,
      paddingBottom: Spacing['3xl'], gap: Spacing.md,
    },
    heroBadge: {
      flexDirection: 'row', alignItems: 'center', gap: 6,
      alignSelf: 'flex-start', backgroundColor: 'rgba(255,255,255,0.15)',
      borderRadius: Radius.full, paddingHorizontal: 12, paddingVertical: 5,
    },
    heroBadgeDot: { color: C.accentLight, fontSize: 8 },
    heroBadgeText: { fontSize: Typography.xs, color: '#ffffff', fontWeight: '600' },
    heroTitle: {
      fontSize: Typography['3xl'], fontWeight: '800',
      color: '#ffffff', lineHeight: 38,
    },
    heroSub: { fontSize: Typography.sm, color: 'rgba(255,255,255,0.8)', lineHeight: 20 },
    searchBox: {
      flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
      backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: Radius.xl,
      paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
      borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
    },
    searchIcon: { fontSize: 16 },
    searchInput: { flex: 1, fontSize: Typography.base, color: '#ffffff' },
    searchDropdown: {
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      borderWidth: 1, borderColor: C.border, overflow: 'hidden',
    },
    searchResult: {
      paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
      borderBottomWidth: 1, borderBottomColor: C.borderMuted,
    },
    searchResultName: { fontSize: Typography.sm, fontWeight: '600', color: C.textPrimary },
    searchResultSub: { fontSize: Typography.xs, color: C.textMuted, marginTop: 2 },
    quickActions: {
      flexDirection: 'row', paddingHorizontal: Spacing.base,
      gap: Spacing.sm, marginTop: -Spacing.xl, marginBottom: Spacing.base,
    },
    quickAction: {
      flex: 1, alignItems: 'center', gap: 6, padding: Spacing.md,
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 4,
      borderWidth: 1, borderColor: C.border,
    },
    quickActionIconWrap: {
      width: 44, height: 44, borderRadius: 22,
      alignItems: 'center', justifyContent: 'center',
    },
    quickActionIcon: { fontSize: 22 },
    quickActionLabel: {
      fontSize: Typography.xs, color: C.textSecondary,
      textAlign: 'center', fontWeight: '600',
    },
    certsRow: {
      flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm,
      paddingHorizontal: Spacing.base, marginBottom: Spacing.base,
    },
    certBadge: {
      backgroundColor: C.bgSurface, borderRadius: Radius.full,
      paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderColor: C.border,
    },
    certText: { fontSize: Typography.xs, color: C.textGreen, fontWeight: '600' },
    section: { paddingHorizontal: Spacing.base, marginBottom: Spacing.xl },
    sectionHeader: {
      flexDirection: 'row', justifyContent: 'space-between',
      alignItems: 'center', marginBottom: Spacing.base,
    },
    sectionTitle: { fontSize: Typography.lg, fontWeight: '800', color: C.textPrimary },
    sectionLink: { fontSize: Typography.sm, color: C.accent, fontWeight: '600' },
    categoriesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
    categoryCard: {
      width: (width - Spacing.base * 2 - Spacing.sm) / 2,
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      padding: Spacing.base, borderWidth: 1, borderColor: C.border,
      gap: 4, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
    },
    categoryCardAccent: { backgroundColor: C.primary, borderColor: C.primary },
    categoryIcon: { fontSize: 32 },
    categoryName: { fontSize: Typography.sm, fontWeight: '700', color: C.textPrimary },
    categoryNameAccent: { color: '#ffffff' },
    categoryCount: { fontSize: Typography.xs, color: C.textMuted },
    categoryCountAccent: { color: 'rgba(255,255,255,0.8)' },
    statsRow: {
      flexDirection: 'row', justifyContent: 'space-around',
      marginHorizontal: Spacing.base, marginBottom: Spacing.xl,
      padding: Spacing.lg, backgroundColor: C.bgCard,
      borderRadius: Radius.xl, borderWidth: 1, borderColor: C.border,
      shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
    },
    stat: { alignItems: 'center', gap: 2 },
    statIcon: { fontSize: 20 },
    statValue: { fontSize: Typography.xl, fontWeight: '800', color: C.primary },
    statLabel: { fontSize: Typography.xs, color: C.textMuted },
    productsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.base },
    productCard: {
      width: (width - Spacing.base * 2 - Spacing.base) / 2,
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      overflow: 'hidden', borderWidth: 1, borderColor: C.border,
      shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
    },
    bestSellerBadge: {
      position: 'absolute', top: Spacing.sm, left: Spacing.sm, zIndex: 1,
      backgroundColor: C.accent, borderRadius: Radius.full,
      paddingHorizontal: 8, paddingVertical: 3,
    },
    bestSellerText: { fontSize: 9, color: '#ffffff', fontWeight: '700' },
    productImageWrap: {
      width: '100%', height: 140, backgroundColor: C.bgSurface,
      alignItems: 'center', justifyContent: 'center',
    },
    productImage: { width: '85%', height: '85%' },
    productInfo: { padding: Spacing.md, gap: 3 },
    productCat: { fontSize: Typography.xs, color: C.accent, fontWeight: '600' },
    productName: { fontSize: Typography.sm, fontWeight: '700', color: C.textPrimary },
    productAI: { fontSize: 10, color: C.textMuted },
    ctaBanner: {
      marginHorizontal: Spacing.base, marginBottom: Spacing.base,
      backgroundColor: C.primary, borderRadius: Radius['2xl'],
      padding: Spacing.xl, gap: Spacing.sm, alignItems: 'center',
    },
    ctaTitle: {
      fontSize: Typography.lg, fontWeight: '800',
      color: '#ffffff', textAlign: 'center',
    },
    ctaSub: { fontSize: Typography.sm, color: 'rgba(255,255,255,0.8)', textAlign: 'center' },
    ctaBtn: {
      marginTop: Spacing.sm, backgroundColor: C.accent,
      borderRadius: Radius.full, paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md,
    },
    ctaBtnText: { color: '#ffffff', fontWeight: '700', fontSize: Typography.sm },
  });
}