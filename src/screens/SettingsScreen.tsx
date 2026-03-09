import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, Switch, Linking, Image,
} from 'react-native';
import { useLocaleStore, useThemeStore, useNotifStore, useOfflineStore } from '../hooks/useStore';
import { useAppTheme } from '../hooks/useAppTheme';
import { Typography, Spacing, Radius } from '../theme';

const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧', native: 'English' },
  { code: 'ar', label: 'Arabic', flag: '🇦🇪', native: 'العربية' },
  { code: 'zh', label: 'Chinese', flag: '🇨🇳', native: '中文' },
  { code: 'fr', label: 'French', flag: '🇫🇷', native: 'Français' },
];

export default function SettingsScreen() {
  const C = useAppTheme();
  const { locale, setLocale } = useLocaleStore();
  const { isDark, toggleTheme } = useThemeStore();
  const { notifEnabled, toggleNotif } = useNotifStore();
  const { clearSync, lastSync } = useOfflineStore();

  const s = makeStyles(C);

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={s.header}>
          <Image source={require('../../assets/logo.png')} style={s.logo} resizeMode="contain" />
          <Text style={s.headerTitle}>Settings</Text>
        </View>

        {/* Language */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>🌐 LANGUAGE</Text>
          <View style={s.card}>
            {LANGUAGES.map((lang, index) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  s.langRow,
                  index < LANGUAGES.length - 1 && s.rowBorder,
                  locale === lang.code && s.langRowActive,
                ]}
                onPress={() => setLocale(lang.code)}
              >
                <Text style={s.langFlag}>{lang.flag}</Text>
                <View style={s.langInfo}>
                  <Text style={[s.langLabel, locale === lang.code && s.langLabelActive]}>
                    {lang.label}
                  </Text>
                  <Text style={s.langNative}>{lang.native}</Text>
                </View>
                <View style={[s.radio, locale === lang.code && s.radioActive]}>
                  {locale === lang.code && <View style={s.radioDot} />}
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <Text style={s.hintText}>
            ✦ Language will update all product names and descriptions
          </Text>
        </View>

        {/* Appearance */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>🎨 APPEARANCE</Text>
          <View style={s.card}>
            <View style={s.settingRow}>
              <View style={s.settingLeft}>
                <View style={[s.iconWrap, { backgroundColor: isDark ? '#ffffff15' : '#f3f4f6' }]}>
                  <Text style={s.iconText}>{isDark ? '🌙' : '☀️'}</Text>
                </View>
                <View>
                  <Text style={s.settingLabel}>Dark Mode</Text>
                  <Text style={s.settingDesc}>
                    {isDark ? 'Dark theme is ON' : 'Light theme is ON'}
                  </Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: '#d1d5db', true: C.primary + '80' }}
                thumbColor={isDark ? C.primary : '#ffffff'}
              />
            </View>
          </View>
        </View>

        {/* Notifications */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>🔔 NOTIFICATIONS</Text>
          <View style={s.card}>
            <View style={s.settingRow}>
              <View style={s.settingLeft}>
                <View style={[s.iconWrap, { backgroundColor: C.accent + '20' }]}>
                  <Text style={s.iconText}>📣</Text>
                </View>
                <View>
                  <Text style={s.settingLabel}>Push Notifications</Text>
                  <Text style={s.settingDesc}>
                    {notifEnabled ? 'Notifications are ON' : 'Notifications are OFF'}
                  </Text>
                </View>
              </View>
              <Switch
                value={notifEnabled}
                onValueChange={toggleNotif}
                trackColor={{ false: '#d1d5db', true: C.primary + '80' }}
                thumbColor={notifEnabled ? C.primary : '#ffffff'}
              />
            </View>
          </View>
        </View>

        {/* Contact */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>📞 CONTACT US</Text>
          <View style={s.card}>
            <TouchableOpacity
              style={[s.linkRow, s.rowBorder]}
              onPress={() => Linking.openURL('https://wa.me/916385848466')}
            >
              <View style={[s.iconWrap, { backgroundColor: '#25D36620' }]}>
                <Text style={s.iconText}>💬</Text>
              </View>
              <View style={s.linkInfo}>
                <Text style={s.settingLabel}>WhatsApp</Text>
                <Text style={s.settingDesc}>+91 63858 48466</Text>
              </View>
              <Text style={s.chevron}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[s.linkRow, s.rowBorder]}
              onPress={() => Linking.openURL('mailto:info@kriya.ltd')}
            >
              <View style={[s.iconWrap, { backgroundColor: C.primary + '20' }]}>
                <Text style={s.iconText}>📧</Text>
              </View>
              <View style={s.linkInfo}>
                <Text style={s.settingLabel}>Email</Text>
                <Text style={s.settingDesc}>info@kriya.ltd</Text>
              </View>
              <Text style={s.chevron}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={s.linkRow}
              onPress={() => Linking.openURL('https://kriya.ltd')}
            >
              <View style={[s.iconWrap, { backgroundColor: C.primary + '15' }]}>
                <Text style={s.iconText}>🌐</Text>
              </View>
              <View style={s.linkInfo}>
                <Text style={s.settingLabel}>Website</Text>
                <Text style={s.settingDesc}>kriya.ltd</Text>
              </View>
              <Text style={s.chevron}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Data */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>💾 DATA</Text>
          <View style={s.card}>
            <TouchableOpacity style={s.linkRow} onPress={clearSync}>
              <View style={[s.iconWrap, { backgroundColor: '#ef444420' }]}>
                <Text style={s.iconText}>🗑</Text>
              </View>
              <View style={s.linkInfo}>
                <Text style={[s.settingLabel, { color: '#ef4444' }]}>Clear Offline Data</Text>
                <Text style={s.settingDesc}>
                  {lastSync
                    ? `Last synced: ${new Date(lastSync).toLocaleDateString()}`
                    : 'No offline data downloaded'}
                </Text>
              </View>
              <Text style={s.chevron}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* About */}
        <View style={s.section}>
          <Text style={s.sectionTitle}>ℹ️ ABOUT</Text>
          <View style={s.card}>
            {[
              { label: 'App Version', value: '1.0.0' },
              { label: 'Build Date', value: '2025.03.06' },
              { label: 'Company', value: 'Kriya Ltd' },
              { label: 'Products', value: '34 Products' },
              { label: 'Languages', value: 'EN, AR, ZH, FR' },
            ].map((item, index, arr) => (
              <View
                key={item.label}
                style={[s.infoRow, index < arr.length - 1 && s.rowBorder]}
              >
                <Text style={s.infoLabel}>{item.label}</Text>
                <Text style={s.infoValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Footer */}
        <View style={s.footer}>
          <Image source={require('../../assets/logo.png')} style={s.footerLogo} resizeMode="contain" />
          <Text style={s.footerText}>© Kriya Ltd 2025</Text>
          <Text style={s.footerSub}>Organic Crop Care Solutions</Text>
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
      flexDirection: 'row', alignItems: 'center', gap: Spacing.md,
      paddingHorizontal: Spacing.base, paddingTop: 55, paddingBottom: Spacing.base,
      backgroundColor: C.bgCard, borderBottomWidth: 1, borderBottomColor: C.border,
    },
    logo: { height: 32, width: 90 },
    headerTitle: { fontSize: Typography.xl, fontWeight: '800', color: C.textPrimary },
    section: { paddingHorizontal: Spacing.base, marginTop: Spacing.xl },
    sectionTitle: {
      fontSize: Typography.xs, fontWeight: '700', color: C.textMuted,
      marginBottom: Spacing.sm, letterSpacing: 1,
    },
    hintText: {
      fontSize: Typography.xs, color: C.textMuted,
      marginTop: Spacing.sm, paddingHorizontal: Spacing.sm,
    },
    card: {
      backgroundColor: C.bgCard, borderRadius: Radius.xl,
      borderWidth: 1, borderColor: C.border, overflow: 'hidden',
      shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
    },
    rowBorder: { borderBottomWidth: 1, borderBottomColor: C.borderMuted },
    langRow: {
      flexDirection: 'row', alignItems: 'center',
      gap: Spacing.md, padding: Spacing.base,
    },
    langRowActive: { backgroundColor: C.bgSurface },
    langFlag: { fontSize: 28 },
    langInfo: { flex: 1 },
    langLabel: { fontSize: Typography.base, fontWeight: '600', color: C.textPrimary },
    langLabelActive: { color: C.primary },
    langNative: { fontSize: Typography.xs, color: C.textMuted, marginTop: 2 },
    radio: {
      width: 22, height: 22, borderRadius: 11,
      borderWidth: 2, borderColor: C.border,
      alignItems: 'center', justifyContent: 'center',
    },
    radioActive: { borderColor: C.primary },
    radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: C.primary },
    settingRow: {
      flexDirection: 'row', alignItems: 'center',
      justifyContent: 'space-between', padding: Spacing.base,
    },
    settingLeft: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, flex: 1 },
    iconWrap: {
      width: 44, height: 44, borderRadius: Radius.md,
      alignItems: 'center', justifyContent: 'center',
    },
    iconText: { fontSize: 22 },
    settingLabel: { fontSize: Typography.base, fontWeight: '600', color: C.textPrimary },
    settingDesc: { fontSize: Typography.xs, color: C.textMuted, marginTop: 2 },
    linkRow: {
      flexDirection: 'row', alignItems: 'center',
      gap: Spacing.md, padding: Spacing.base,
    },
    linkInfo: { flex: 1 },
    chevron: { fontSize: 22, color: C.textMuted },
    infoRow: {
      flexDirection: 'row', justifyContent: 'space-between',
      alignItems: 'center', padding: Spacing.base,
    },
    infoLabel: { fontSize: Typography.sm, color: C.textMuted },
    infoValue: { fontSize: Typography.sm, fontWeight: '600', color: C.textPrimary },
    footer: {
      alignItems: 'center', paddingVertical: Spacing['2xl'],
      gap: Spacing.sm, marginTop: Spacing.xl,
    },
    footerLogo: { height: 40, width: 110 },
    footerText: { fontSize: Typography.sm, fontWeight: '600', color: C.textSecondary },
    footerSub: { fontSize: Typography.xs, color: C.textMuted },
  });
}