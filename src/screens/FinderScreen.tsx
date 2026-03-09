import React, { useState, useMemo } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  ScrollView, Modal, Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { useAppTheme } from '../hooks/useAppTheme';
import { useTranslation } from '../hooks/useTranslation';
import { Typography, Spacing, Radius } from '../theme';

const TRANSLATIONS: Record<string, Record<string, string>> = {
  title: { en: 'Crop / Pest Finder', zh: '作物/害虫查询', ar: 'البحث عن المحاصيل/الآفات', fr: 'Recherche Culture/Ravageur' },
  subtitle: { en: 'Find the right biological solution for your crop', zh: '为您的作物找到正确的生物解决方案', ar: 'ابحث عن الحل البيولوجي المناسب لمحصولك', fr: 'Trouvez la solution biologique adaptée à votre culture' },
  selectCrop: { en: 'SELECT CROP', zh: '选择作物', ar: 'اختر المحصول', fr: 'SÉLECTIONNER LA CULTURE' },
  selectPest: { en: 'SELECT PEST / DISEASE', zh: '选择害虫/病害', ar: 'اختر الآفة / المرض', fr: 'SÉLECTIONNER RAVAGEUR / MALADIE' },
  cropPlaceholder: { en: 'Select Crop', zh: '选择作物', ar: 'اختر المحصول', fr: 'Choisir la culture' },
  pestPlaceholder: { en: 'Select Pest / Disease', zh: '选择害虫/病害', ar: 'اختر الآفة', fr: 'Choisir ravageur' },
  clearFilters: { en: '✕ Clear Filters', zh: '✕ 清除筛选', ar: '✕ مسح الفلاتر', fr: '✕ Effacer les filtres' },
  matchingProducts: { en: 'Matching Products', zh: '匹配产品', ar: 'المنتجات المطابقة', fr: 'Produits correspondants' },
  noProducts: { en: 'No products found for this combination', zh: '未找到匹配的产品', ar: 'لم يتم العثور على منتجات', fr: 'Aucun produit trouvé' },
  selectToCrop: { en: 'Select a crop to begin', zh: '选择作物开始', ar: 'اختر محصولاً للبدء', fr: 'Sélectionnez une culture pour commencer' },
};

export default function FinderScreen() {
  const navigation = useNavigation<any>();
  const C = useAppTheme();
  const { tStr, locale } = useTranslation();
  const [selectedCrop, setSelectedCrop] = useState('');
  const [selectedPest, setSelectedPest] = useState('');
  const [showCropPicker, setShowCropPicker] = useState(false);
  const [showPestPicker, setShowPestPicker] = useState(false);

  const tr = (key: string) => TRANSLATIONS[key]?.[locale] ?? TRANSLATIONS[key]?.['en'] ?? key;

  const allCrops = useMemo(() =>
    [...new Set(PRODUCTS.flatMap(p => p.cropsTags))].sort(), []);

  const availablePests = useMemo(() => {
    const base = selectedCrop
      ? PRODUCTS.filter(p => p.cropsTags.includes(selectedCrop))
      : PRODUCTS;
    return [...new Set(base.flatMap(p => p.pestTags))].sort();
  }, [selectedCrop]);

  const results = useMemo(() => {
    if (!selectedCrop && !selectedPest) return [];
    return PRODUCTS.filter(p => {
      if (!p.isPublished) return false;
      if (selectedCrop && !p.cropsTags.includes(selectedCrop)) return false;
      if (selectedPest && !p.pestTags.includes(selectedPest)) return false;
      return true;
    });
  }, [selectedCrop, selectedPest]);

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const s = makeStyles(C);

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Banner - Orange like website */}
        <View style={s.banner}>
          <Text style={s.bannerIcon}>🔬</Text>
          <Text style={s.bannerTitle}>{tr('title')}</Text>
          <Text style={s.bannerSub}>{tr('subtitle')}</Text>
        </View>

        <View style={s.content}>

          {/* Crop Selector */}
          <View style={s.selectorGroup}>
            <Text style={s.selectorLabel}>{tr('selectCrop')}</Text>
            <TouchableOpacity
              style={[s.selectorBtn, selectedCrop ? s.selectorBtnActive : null]}
              onPress={() => setShowCropPicker(true)}
            >
              <Text style={s.selectorBtnIcon}>🌾</Text>
              <Text style={[s.selectorBtnText, selectedCrop ? s.selectorBtnTextActive : null]}>
                {selectedCrop ? capitalize(selectedCrop) : tr('cropPlaceholder')}
              </Text>
              <Text style={s.arrow}>▾</Text>
            </TouchableOpacity>
          </View>

          {/* Pest Selector */}
          <View style={s.selectorGroup}>
            <Text style={s.selectorLabel}>{tr('selectPest')}</Text>
            <TouchableOpacity
              style={[
                s.selectorBtn,
                selectedPest ? s.selectorBtnActive : null,
                !selectedCrop ? s.selectorBtnDisabled : null,
              ]}
              onPress={() => selectedCrop && setShowPestPicker(true)}
            >
              <Text style={s.selectorBtnIcon}>🎯</Text>
              <Text style={[s.selectorBtnText, selectedPest ? s.selectorBtnTextActive : null]}>
                {selectedPest ? capitalize(selectedPest) : tr('pestPlaceholder')}
              </Text>
              <Text style={s.arrow}>▾</Text>
            </TouchableOpacity>
          </View>

          {/* Clear Filters */}
          {(selectedCrop || selectedPest) && (
            <TouchableOpacity
              style={s.clearBtn}
              onPress={() => { setSelectedCrop(''); setSelectedPest(''); }}
            >
              <Text style={s.clearBtnText}>{tr('clearFilters')}</Text>
            </TouchableOpacity>
          )}

          {/* Results */}
          {(selectedCrop || selectedPest) ? (
            <View>
              <Text style={s.resultsTitle}>
                {tr('matchingProducts')} ({results.length})
              </Text>
              {results.length === 0 ? (
                <View style={s.noResults}>
                  <Text style={s.noResultsIcon}>🔍</Text>
                  <Text style={s.noResultsText}>{tr('noProducts')}</Text>
                </View>
              ) : (
                results.map(p => {
                  const cat = CATEGORIES.find(c => c.id === p.categoryId);
                  return (
                    <TouchableOpacity
                      key={p.id}
                      style={s.resultCard}
                      onPress={() => navigation.navigate('Products', {
                        screen: 'ProductDetail', params: { productId: p.id },
                      })}
                    >
                      <Text style={s.resultCat}>{cat?.icon} {cat?.name.en}</Text>
                      <Text style={s.resultName}>{p.name.en}</Text>
                      {p.activeIngredient && (
                        <Text style={s.resultAI}>{p.activeIngredient}</Text>
                      )}
                      <View style={s.resultTags}>
                        {p.cropsTags.slice(0, 3).map(tag => (
                          <View key={tag} style={s.tag}>
                            <Text style={s.tagText}>{tag}</Text>
                          </View>
                        ))}
                      </View>
                    </TouchableOpacity>
                  );
                })
              )}
            </View>
          ) : (
            <View style={s.initial}>
              <Text style={s.initialIcon}>🌾</Text>
              <Text style={s.initialText}>{tr('selectToCrop')}</Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Crop Picker Modal */}
      <PickerModal
        visible={showCropPicker}
        title={tr('selectCrop')}
        items={allCrops}
        selected={selectedCrop}
        C={C}
        onSelect={(item: string) => {
          setSelectedCrop(item);
          setSelectedPest('');
          setShowCropPicker(false);
        }}
        onClose={() => setShowCropPicker(false)}
      />

      {/* Pest Picker Modal */}
      <PickerModal
        visible={showPestPicker}
        title={tr('selectPest')}
        items={availablePests}
        selected={selectedPest}
        C={C}
        onSelect={(item: string) => {
          setSelectedPest(item);
          setShowPestPicker(false);
        }}
        onClose={() => setShowPestPicker(false)}
      />
    </View>
  );
}

function PickerModal({ visible, title, items, selected, onSelect, onClose, C }: any) {
  const s = makeStyles(C);
  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <Pressable style={s.modalBackdrop} onPress={onClose}>
        <View style={s.modalSheet}>
          <View style={s.modalHandle} />
          <Text style={s.modalTitle}>{title}</Text>
          <ScrollView style={{ maxHeight: 420 }} showsVerticalScrollIndicator={false}>
            {items.map((item: string) => (
              <TouchableOpacity
                key={item}
                style={[s.modalItem, item === selected && s.modalItemActive]}
                onPress={() => onSelect(item)}
              >
                <Text style={[s.modalItemText, item === selected && s.modalItemTextActive]}>
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Text>
                {item === selected && <Text style={{ color: C.primary, fontSize: 16 }}>✓</Text>}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Pressable>
    </Modal>
  );
}

function makeStyles(C: any) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: C.bg },

    // Orange banner like website
    banner: {
      backgroundColor: '#f97316',
      padding: Spacing.base, paddingTop: 60, paddingBottom: Spacing['3xl'],
      alignItems: 'center', gap: Spacing.sm,
    },
    bannerIcon: { fontSize: 52 },
    bannerTitle: { fontSize: Typography['2xl'], fontWeight: '800', color: '#ffffff', textAlign: 'center' },
    bannerSub: { fontSize: Typography.sm, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 20 },

    content: { padding: Spacing.base, gap: Spacing.base },
    selectorGroup: { gap: Spacing.xs },
    selectorLabel: {
      fontSize: Typography.xs, color: C.textMuted,
      fontWeight: '700', letterSpacing: 0.8,
    },
    selectorBtn: {
      flexDirection: 'row', alignItems: 'center', gap: Spacing.sm,
      backgroundColor: C.bgCard, borderWidth: 1, borderColor: C.border,
      borderRadius: Radius.xl, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
      shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
    },
    selectorBtnActive: { borderColor: '#f97316', backgroundColor: '#f9731608' },
    selectorBtnDisabled: { opacity: 0.4 },
    selectorBtnIcon: { fontSize: 18 },
    selectorBtnText: { flex: 1, fontSize: Typography.base, color: C.textMuted },
    selectorBtnTextActive: { color: C.textPrimary, fontWeight: '600' },
    arrow: { fontSize: 14, color: C.textMuted },

    clearBtn: {
      alignSelf: 'center', paddingHorizontal: Spacing.base, paddingVertical: Spacing.sm,
      borderRadius: Radius.full, borderWidth: 1, borderColor: C.borderMuted,
    },
    clearBtnText: { fontSize: Typography.sm, color: C.textMuted },

    resultsTitle: {
      fontSize: Typography.lg, fontWeight: '700',
      color: C.textPrimary, marginBottom: Spacing.base,
    },
    noResults: {
      alignItems: 'center', padding: Spacing['3xl'],
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      borderWidth: 1, borderColor: C.border,
    },
    noResultsIcon: { fontSize: 40 },
    noResultsText: { fontSize: Typography.base, color: C.textMuted, marginTop: Spacing.sm, textAlign: 'center' },

    resultCard: {
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      padding: Spacing.base, marginBottom: Spacing.sm,
      borderWidth: 1, borderColor: C.border, gap: 6,
      shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
    },
    resultCat: { fontSize: Typography.xs, color: '#f97316', fontWeight: '600' },
    resultName: { fontSize: Typography.base, fontWeight: '700', color: C.textPrimary },
    resultAI: { fontSize: Typography.xs, color: C.textGreen, fontStyle: 'italic' },
    resultTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    tag: {
      backgroundColor: C.primary + '15', borderRadius: Radius.full,
      paddingHorizontal: 8, paddingVertical: 3,
    },
    tagText: { fontSize: 10, color: C.textGreen },

    initial: { alignItems: 'center', paddingVertical: 60, gap: Spacing.base },
    initialIcon: { fontSize: 64, opacity: 0.4 },
    initialText: { fontSize: Typography.base, color: C.textMuted },

    modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalSheet: {
      backgroundColor: C.bgCard, borderTopLeftRadius: Radius['2xl'],
      borderTopRightRadius: Radius['2xl'], padding: Spacing.base,
      paddingBottom: Spacing['3xl'], borderTopWidth: 1, borderColor: C.border,
    },
    modalHandle: {
      width: 40, height: 4, borderRadius: 2,
      backgroundColor: C.textMuted, alignSelf: 'center', marginBottom: Spacing.base,
    },
    modalTitle: {
      fontSize: Typography.lg, fontWeight: '700',
      color: C.textPrimary, marginBottom: Spacing.base,
    },
    modalItem: {
      flexDirection: 'row', alignItems: 'center',
      paddingVertical: Spacing.md, paddingHorizontal: Spacing.sm,
      borderRadius: Radius.lg, marginBottom: 2,
    },
    modalItemActive: { backgroundColor: C.bgSurface },
    modalItemText: {
      flex: 1, fontSize: Typography.base,
      color: C.textSecondary, textTransform: 'capitalize',
    },
    modalItemTextActive: { color: C.textPrimary, fontWeight: '600' },
  });
}