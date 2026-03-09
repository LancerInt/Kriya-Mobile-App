import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { OFFLINE_PACK_INFO } from '../data/mockData';
import { useAppTheme } from '../hooks/useAppTheme';
import { useTranslation } from '../hooks/useTranslation';
import { Typography, Spacing, Radius } from '../theme';
import { formatBytes } from '../utils/whatsapp';
import { useOfflineStore } from '../hooks/useStore';

const TRANSLATIONS: Record<string, Record<string, string>> = {
  title: { en: 'Offline Pack', zh: '离线包', ar: 'الحزمة غير المتصلة', fr: 'Pack Hors ligne' },
  subtitle: { en: 'Download all products for use without internet', zh: '下载所有产品以供离线使用', ar: 'تنزيل جميع المنتجات للاستخدام بدون إنترنت', fr: 'Télécharger tous les produits pour une utilisation hors ligne' },
  availablePack: { en: 'Available Pack', zh: '可用包', ar: 'الحزمة المتاحة', fr: 'Pack disponible' },
  yourDevice: { en: 'Your Device', zh: '您的设备', ar: 'جهازك', fr: 'Votre appareil' },
  version: { en: 'Version', zh: '版本', ar: 'الإصدار', fr: 'Version' },
  products: { en: 'Products', zh: '产品', ar: 'المنتجات', fr: 'Produits' },
  packSize: { en: 'Pack Size', zh: '包大小', ar: 'حجم الحزمة', fr: 'Taille du pack' },
  assets: { en: 'Assets', zh: '资源', ar: 'الأصول', fr: 'Ressources' },
  lastSynced: { en: 'Last Synced', zh: '上次同步', ar: 'آخر مزامنة', fr: 'Dernière synchro' },
  storage: { en: 'Storage Used', zh: '已用存储', ar: 'التخزين المستخدم', fr: 'Stockage utilisé' },
  upToDate: { en: '✓ Up to date', zh: '✓ 最新版本', ar: '✓ محدّث', fr: '✓ À jour' },
  updateAvail: { en: 'Update available', zh: '有可用更新', ar: 'تحديث متاح', fr: 'Mise à jour disponible' },
  noPack: { en: 'No pack downloaded', zh: '未下载任何包', ar: 'لم يتم تنزيل أي حزمة', fr: 'Aucun pack téléchargé' },
  downloading: { en: 'Downloading…', zh: '下载中…', ar: 'جاري التنزيل…', fr: 'Téléchargement…' },
  download: { en: '⬇ Download Pack', zh: '⬇ 下载包', ar: '⬇ تنزيل الحزمة', fr: '⬇ Télécharger le pack' },
  update: { en: '⬇ Update Pack', zh: '⬇ 更新包', ar: '⬇ تحديث الحزمة', fr: '⬇ Mettre à jour le pack' },
  deleteData: { en: '🗑 Delete Offline Data', zh: '🗑 删除离线数据', ar: '🗑 حذف البيانات غير المتصلة', fr: '🗑 Supprimer les données hors ligne' },
  whatsIncluded: { en: "What's Included", zh: '包含内容', ar: 'ما يتضمنه', fr: 'Ce qui est inclus' },
  never: { en: 'Never', zh: '从未', ar: 'أبداً', fr: 'Jamais' },
  none: { en: 'None', zh: '无', ar: 'لا شيء', fr: 'Aucun' },
};

export default function OfflineScreen() {
  const C = useAppTheme();
  const { locale } = useTranslation();
  const tr = (key: string) => TRANSLATIONS[key]?.[locale] ?? TRANSLATIONS[key]?.['en'] ?? key;

  const { version, lastSync, localSizeBytes, setSync, clearSync } = useOfflineStore();
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState('');

  const hasLocalPack = !!lastSync;
  const needsUpdate = hasLocalPack && version !== OFFLINE_PACK_INFO.version;

  const mockDownload = async () => {
    setDownloading(true);
    const steps = [
      'Fetching manifest…', 'Downloading product data…',
      'Caching images…', 'Downloading PDFs…', 'Finalizing…',
    ];
    for (let i = 0; i < steps.length; i++) {
      setProgressLabel(steps[i]);
      await new Promise(res => setTimeout(res, 700));
      setProgress(Math.round(((i + 1) / steps.length) * 100));
    }
    setSync(OFFLINE_PACK_INFO.version, OFFLINE_PACK_INFO.sizeBytes);
    setProgressLabel('✅ Complete!');
    await new Promise(res => setTimeout(res, 800));
    setDownloading(false);
    setProgress(0);
    setProgressLabel('');
  };

  const s = makeStyles(C);

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Banner */}
        <View style={s.banner}>
          <Text style={s.bannerIcon}>📦</Text>
          <Text style={s.bannerTitle}>{tr('title')}</Text>
          <Text style={s.bannerSub}>{tr('subtitle')}</Text>
        </View>

        <View style={s.content}>

          {/* Available Pack */}
          <View style={s.card}>
            <Text style={s.cardTitle}>{tr('availablePack')}</Text>
            <View style={s.infoGrid}>
              <InfoTile label={tr('version')} value={OFFLINE_PACK_INFO.version} C={C} />
              <InfoTile label={tr('products')} value={`${OFFLINE_PACK_INFO.productCount}`} C={C} />
              <InfoTile label={tr('packSize')} value={formatBytes(OFFLINE_PACK_INFO.sizeBytes)} C={C} />
              <InfoTile label={tr('assets')} value={`${OFFLINE_PACK_INFO.assetCount}`} C={C} />
            </View>
          </View>

          {/* Your Device */}
          <View style={s.card}>
            <Text style={s.cardTitle}>{tr('yourDevice')}</Text>
            <View style={s.infoGrid}>
              <InfoTile label={tr('lastSynced')} value={lastSync ? new Date(lastSync).toLocaleDateString() : tr('never')} C={C} />
              <InfoTile label={tr('version')} value={version ?? tr('none')} C={C} />
              <InfoTile label={tr('storage')} value={hasLocalPack ? formatBytes(localSizeBytes) : '0 B'} C={C} />
            </View>
            <View style={[
              s.statusBadge,
              hasLocalPack && !needsUpdate ? s.statusGreen :
              needsUpdate ? s.statusAmber : s.statusGray,
            ]}>
              <View style={[
                s.statusDot,
                hasLocalPack && !needsUpdate ? s.dotGreen :
                needsUpdate ? s.dotAmber : s.dotGray,
              ]} />
              <Text style={[
                s.statusText,
                hasLocalPack && !needsUpdate ? s.textGreen :
                needsUpdate ? s.textAmber : s.textGray,
              ]}>
                {hasLocalPack && !needsUpdate ? tr('upToDate') :
                 needsUpdate ? `${tr('updateAvail')} → v${OFFLINE_PACK_INFO.version}` :
                 tr('noPack')}
              </Text>
            </View>
          </View>

          {/* Progress */}
          {downloading && (
            <View style={s.card}>
              <View style={s.progressHeader}>
                <Text style={s.progressLabel}>{tr('downloading')}</Text>
                <Text style={s.progressPct}>{progress}%</Text>
              </View>
              <View style={s.progressTrack}>
                <View style={[s.progressFill, { width: `${progress}%` as any }]} />
              </View>
              <Text style={s.progressStep}>{progressLabel}</Text>
            </View>
          )}

          {/* Download Button */}
          <TouchableOpacity
            style={[s.downloadBtn, downloading && s.downloadBtnDisabled]}
            onPress={mockDownload}
            disabled={downloading}
          >
            <Text style={s.downloadBtnText}>
              {downloading ? tr('downloading') : hasLocalPack ? tr('update') : tr('download')}
            </Text>
          </TouchableOpacity>

          {/* Delete Button */}
          {hasLocalPack && !downloading && (
            <TouchableOpacity style={s.deleteBtn} onPress={clearSync}>
              <Text style={s.deleteBtnText}>{tr('deleteData')}</Text>
            </TouchableOpacity>
          )}

          {/* What's Included */}
          <View style={s.card}>
            <Text style={s.cardTitle}>{tr('whatsIncluded')}</Text>
            {[
              { icon: '🌿', label: '34 Product Pages' },
              { icon: '📸', label: 'All Product Images' },
              { icon: '📄', label: 'TDS & Brochure PDFs' },
              { icon: '🏅', label: 'Certificates' },
              { icon: '🌍', label: '4 Language Support' },
            ].map(item => (
              <View key={item.label} style={s.includeItem}>
                <Text style={s.includeIcon}>{item.icon}</Text>
                <Text style={s.includeLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function InfoTile({ label, value, C }: { label: string; value: string; C: any }) {
  return (
    <View style={{ flex: 1, minWidth: '45%', backgroundColor: C.bgSurface, borderRadius: Radius.lg, padding: Spacing.md, gap: 2 }}>
      <Text style={{ fontSize: Typography.xs, color: C.textMuted }}>{label}</Text>
      <Text style={{ fontSize: Typography.sm, fontWeight: '600', color: C.textPrimary }}>{value}</Text>
    </View>
  );
}

function makeStyles(C: any) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: C.bg },
    banner: {
      backgroundColor: C.primaryDark,
      padding: Spacing.base, paddingTop: 60, paddingBottom: Spacing['3xl'],
      alignItems: 'center', gap: Spacing.sm,
    },
    bannerIcon: { fontSize: 52 },
    bannerTitle: { fontSize: Typography['2xl'], fontWeight: '800', color: '#ffffff' },
    bannerSub: { fontSize: Typography.sm, color: 'rgba(255,255,255,0.85)', textAlign: 'center' },
    content: { padding: Spacing.base, gap: Spacing.base, paddingBottom: 100 },
    card: {
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      padding: Spacing.base, borderWidth: 1, borderColor: C.border, gap: Spacing.md,
      shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
    },
    cardTitle: { fontSize: Typography.base, fontWeight: '700', color: C.textPrimary },
    infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
    statusBadge: {
      flexDirection: 'row', alignItems: 'center', gap: 8,
      padding: Spacing.md, borderRadius: Radius.lg, borderWidth: 1,
    },
    statusGreen: { backgroundColor: C.primary + '10', borderColor: C.primary + '30' },
    statusAmber: { backgroundColor: '#f9731610', borderColor: '#f9731630' },
    statusGray: { backgroundColor: C.bgSurface, borderColor: C.border },
    statusDot: { width: 7, height: 7, borderRadius: 4 },
    dotGreen: { backgroundColor: C.primary },
    dotAmber: { backgroundColor: '#f97316' },
    dotGray: { backgroundColor: C.textMuted },
    statusText: { fontSize: Typography.sm, fontWeight: '500', flex: 1 },
    textGreen: { color: C.textGreen },
    textAmber: { color: '#f97316' },
    textGray: { color: C.textMuted },
    progressHeader: { flexDirection: 'row', justifyContent: 'space-between' },
    progressLabel: { fontSize: Typography.sm, color: C.textSecondary },
    progressPct: { fontSize: Typography.sm, fontWeight: '700', color: C.primaryLight },
    progressTrack: {
      height: 6, backgroundColor: C.bgSurface,
      borderRadius: Radius.full, overflow: 'hidden',
    },
    progressFill: { height: '100%', backgroundColor: C.primary, borderRadius: Radius.full },
    progressStep: { fontSize: Typography.xs, color: C.textMuted },
    downloadBtn: {
      backgroundColor: C.primary, borderRadius: Radius.lg,
      paddingVertical: Spacing.md, alignItems: 'center',
    },
    downloadBtnDisabled: { opacity: 0.5 },
    downloadBtnText: { color: '#ffffff', fontWeight: '700', fontSize: Typography.base },
    deleteBtn: {
      borderWidth: 1, borderColor: '#ef444430',
      borderRadius: Radius.lg, paddingVertical: Spacing.md,
      alignItems: 'center', backgroundColor: '#ef444410',
    },
    deleteBtnText: { color: '#ef4444', fontWeight: '600', fontSize: Typography.base },
    includeItem: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, paddingVertical: 3 },
    includeIcon: { fontSize: 18, width: 28, textAlign: 'center' },
    includeLabel: { fontSize: Typography.sm, color: C.textSecondary },
  });
}