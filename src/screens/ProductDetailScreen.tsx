import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Image, Linking,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { PRODUCT_IMAGES } from '../data/productImages';
import { useAppTheme } from '../hooks/useAppTheme';
import { useTranslation } from '../hooks/useTranslation';
import { Typography, Spacing, Radius } from '../theme';

type TabKey = 'overview' | 'gallery' | 'dossier';

export default function ProductDetailScreen() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const C = useAppTheme();
  const { t } = useTranslation();
  const [tab, setTab] = useState<TabKey>('overview');
  const [galleryIndex, setGalleryIndex] = useState(0);

  const product = PRODUCTS.find(p => p.id === route.params?.productId);
  if (!product) return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: C.bg }}>
      <Text style={{ color: C.textMuted }}>Product not found.</Text>
    </View>
  );

  const category = CATEGORIES.find(c => c.id === product.categoryId);
  const galleryAssets = product.assets.filter(a => a.type === 'IMAGE');
  const tdsAssets = product.assets.filter(a => a.kind === 'TDS');
  const brochures = product.assets.filter(a => a.kind === 'BROCHURE');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'gallery', label: 'Gallery' },
    { key: 'dossier', label: 'Dossier' },
  ];

  const openWhatsApp = () => {
    const msg = `Hello Kriya Team,\n\nI am interested in *${product.name.en}*.\n\nPlease share pricing and availability.\n\nThank you.`;
    Linking.openURL(`https://wa.me/916385848466?text=${encodeURIComponent(msg)}`);
  };

  const s = makeStyles(C);

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Hero */}
        <View style={s.heroWrap}>
          <Image
            source={PRODUCT_IMAGES[product.id] ?? { uri: galleryAssets[0]?.uri }}
            style={s.heroImage}
            resizeMode="contain"
          />
          <LinearGradient colors={['transparent', C.bg]} style={s.heroFade} />
          <TouchableOpacity style={s.backBtn} onPress={() => navigation.goBack()}>
            <Text style={s.backBtnText}>←</Text>
          </TouchableOpacity>
          {category && (
            <View style={s.catBadge}>
              <Text style={s.catBadgeText}>{category.icon} {t(category.name)}</Text>
            </View>
          )}
        </View>

        {/* Product Header */}
        <View style={s.productHeader}>
          <Text style={s.productName}>{t(product.name)}</Text>
          {product.activeIngredient && (
            <Text style={s.activeIngredient}>{product.activeIngredient}</Text>
          )}
          <View style={s.actionRow}>
            <TouchableOpacity style={s.btnWhatsApp} onPress={openWhatsApp}>
              <Text style={s.btnWhatsAppText}>💬 WhatsApp</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={s.btnQuote}
              onPress={() => navigation.navigate('Quote', { product: product.name.en })}
            >
              <Text style={s.btnQuoteText}>📋 Get Quote</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={s.tabsRow}>
          {tabs.map(({ key, label }) => (
            <TouchableOpacity
              key={key}
              style={[s.tab, tab === key && s.tabActive]}
              onPress={() => setTab(key)}
            >
              <Text style={[s.tabText, tab === key && s.tabTextActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Overview Tab */}
        {tab === 'overview' && (
          <View style={s.section}>
            <View style={s.card}>
              <Text style={s.cardTitle}>📝 Description</Text>
              <Text style={s.cardBody}>{t(product.description)}</Text>
            </View>

            {product.formulation && (
              <View style={s.infoRow}>
                <Text style={s.infoLabel}>Formulation</Text>
                <Text style={s.infoValue}>{product.formulation}</Text>
              </View>
            )}

            {product.microbialInfo && (
              <View style={[s.card, { borderColor: 'rgba(59,130,246,0.25)' }]}>
                <Text style={s.cardTitle}>🔬 Microbial Info</Text>
                <Text style={s.cardBody}>{t(product.microbialInfo)}</Text>
              </View>
            )}

            <View style={s.card}>
              <Text style={s.cardTitle}>🌾 Recommended Crops</Text>
              <View style={s.tagWrap}>
                {product.cropsTags.map(tag => (
                  <View key={tag} style={s.tagGreen}>
                    <Text style={s.tagGreenText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={s.card}>
              <Text style={s.cardTitle}>🎯 Target Pests / Diseases</Text>
              <View style={s.tagWrap}>
                {product.pestTags.map(tag => (
                  <View key={tag} style={s.tagRed}>
                    <Text style={s.tagRedText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}

        {/* Gallery Tab */}
        {tab === 'gallery' && (
          <View style={s.section}>
            <Image
              source={PRODUCT_IMAGES[product.id] ?? { uri: galleryAssets[0]?.uri }}
              style={s.galleryMain}
              resizeMode="contain"
            />
            {galleryAssets.length > 1 && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: Spacing.sm }}>
                {galleryAssets.map((a, i) => (
                  <TouchableOpacity key={a.id} onPress={() => setGalleryIndex(i)}>
                    <Image
                      source={{ uri: a.uri }}
                      style={[s.thumb, i === galleryIndex && s.thumbActive]}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>
        )}

        {/* Dossier Tab */}
        {tab === 'dossier' && (
          <View style={s.section}>
            {tdsAssets.length > 0 && (
              <View style={s.card}>
                <Text style={s.cardTitle}>📄 Technical Data Sheet</Text>
                {tdsAssets.map(a => (
                  <TouchableOpacity key={a.id} style={s.docRow} onPress={() => Linking.openURL(a.uri)}>
                    <Text style={s.docName}>TDS - {product.name.en}</Text>
                    {a.meta?.version && (
                      <View style={s.versionBadge}>
                        <Text style={s.versionText}>v{a.meta.version}</Text>
                      </View>
                    )}
                    <Text style={s.docArrow}>→</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
            {brochures.length > 0 && (
              <View style={s.card}>
                <Text style={s.cardTitle}>📋 Brochure</Text>
                {brochures.map(a => (
                  <TouchableOpacity key={a.id} style={s.docRow} onPress={() => Linking.openURL(a.uri)}>
                    <Text style={s.docName}>Brochure - {product.name.en}</Text>
                    <Text style={s.docArrow}>→</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
            {tdsAssets.length === 0 && brochures.length === 0 && (
              <View style={s.emptyState}>
                <Text style={s.emptyIcon}>📂</Text>
                <Text style={s.emptyText}>No documents available</Text>
              </View>
            )}
          </View>
        )}

        <View style={{ height: 60 }} />
      </ScrollView>
    </View>
  );
}

function makeStyles(C: any) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: C.bg },
    heroWrap: { height: 300, position: 'relative', backgroundColor: C.bgCard },
    heroImage: { width: '100%', height: '100%' },
    heroFade: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 },
    backBtn: {
      position: 'absolute', top: 50, left: Spacing.base,
      width: 40, height: 40, borderRadius: 20,
      backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center',
    },
    backBtnText: { fontSize: 20, color: '#ffffff' },
    catBadge: {
      position: 'absolute', bottom: Spacing.md, left: Spacing.base,
      backgroundColor: C.bgCard + 'ee', borderRadius: Radius.full,
      paddingHorizontal: 12, paddingVertical: 5, borderWidth: 1, borderColor: C.border,
    },
    catBadgeText: { fontSize: Typography.xs, color: C.textGreen },
    productHeader: { padding: Spacing.base, gap: Spacing.sm },
    productName: { fontSize: Typography['2xl'], fontWeight: '800', color: C.textPrimary },
    activeIngredient: { fontSize: Typography.sm, color: C.textGreen, fontStyle: 'italic' },
    actionRow: { flexDirection: 'row', gap: Spacing.sm, marginTop: Spacing.xs },
    btnWhatsApp: {
      flex: 1, alignItems: 'center', justifyContent: 'center',
      backgroundColor: '#25D366', borderRadius: Radius.lg, paddingVertical: Spacing.md,
    },
    btnWhatsAppText: { color: '#ffffff', fontWeight: '600', fontSize: Typography.sm },
    btnQuote: {
      flex: 1, alignItems: 'center', justifyContent: 'center',
      borderWidth: 1, borderColor: C.borderLight,
      borderRadius: Radius.lg, paddingVertical: Spacing.md,
    },
    btnQuoteText: { color: C.textGreen, fontWeight: '600', fontSize: Typography.sm },
    tabsRow: {
      flexDirection: 'row', borderBottomWidth: 1,
      borderBottomColor: C.borderMuted, paddingHorizontal: Spacing.base,
      backgroundColor: C.bgCard,
    },
    tab: {
      paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
      borderBottomWidth: 2, borderBottomColor: 'transparent',
    },
    tabActive: { borderBottomColor: C.primary },
    tabText: { fontSize: Typography.sm, color: C.textMuted },
    tabTextActive: { color: C.textGreen, fontWeight: '600' },
    section: { padding: Spacing.base, gap: Spacing.base },
    card: {
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      padding: Spacing.base, borderWidth: 1, borderColor: C.border, gap: Spacing.sm,
    },
    cardTitle: { fontSize: Typography.base, fontWeight: '600', color: C.textPrimary },
    cardBody: { fontSize: Typography.sm, color: C.textSecondary, lineHeight: 22 },
    infoRow: {
      flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
      backgroundColor: C.bgCard, borderRadius: Radius.lg,
      paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
      borderWidth: 1, borderColor: C.border,
    },
    infoLabel: { fontSize: Typography.sm, color: C.textMuted },
    infoValue: { fontSize: Typography.sm, color: C.textGreen, fontWeight: '600' },
    tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    tagGreen: {
      backgroundColor: C.primary + '15', borderRadius: Radius.full,
      paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderColor: C.primary + '25',
    },
    tagGreenText: { fontSize: Typography.xs, color: C.textGreen },
    tagRed: {
      backgroundColor: '#ef444415', borderRadius: Radius.full,
      paddingHorizontal: 10, paddingVertical: 4, borderWidth: 1, borderColor: '#ef444425',
    },
    tagRedText: { fontSize: Typography.xs, color: '#ef4444' },
    galleryMain: { width: '100%', height: 300, borderRadius: Radius.xl, backgroundColor: C.bgCard },
    thumb: { width: 70, height: 70, borderRadius: Radius.md, marginRight: Spacing.sm, opacity: 0.5 },
    thumbActive: { opacity: 1, borderWidth: 2, borderColor: C.primary },
    docRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, paddingVertical: Spacing.sm },
    docName: { flex: 1, fontSize: Typography.sm, color: C.textPrimary },
    versionBadge: {
      backgroundColor: C.primary + '20', borderRadius: Radius.full,
      paddingHorizontal: 7, paddingVertical: 2,
    },
    versionText: { fontSize: Typography.xs, color: C.textGreen },
    docArrow: { fontSize: 18, color: C.textMuted },
    emptyState: { alignItems: 'center', paddingVertical: 60, gap: Spacing.base },
    emptyIcon: { fontSize: 48, opacity: 0.4 },
    emptyText: { fontSize: Typography.base, color: C.textMuted },
  });
}