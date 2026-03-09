import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Modal, Pressable,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { REGIONS } from '../data/mockData';
import { useAppTheme } from '../hooks/useAppTheme';
import { useTranslation } from '../hooks/useTranslation';
import { Typography, Spacing, Radius } from '../theme';
import { openWhatsApp, openEmail, buildWhatsAppMessage } from '../utils/whatsapp';

const TRANSLATIONS: Record<string, Record<string, string>> = {
  title: { en: 'Request a Quote', zh: '请求报价', ar: 'طلب عرض سعر', fr: 'Demander un devis' },
  subtitle: { en: 'We respond within 24 hours', zh: '我们在24小时内回复', ar: 'نرد خلال 24 ساعة', fr: 'Nous répondons dans les 24 heures' },
  fullName: { en: 'FULL NAME *', zh: '全名 *', ar: 'الاسم الكامل *', fr: 'NOM COMPLET *' },
  email: { en: 'EMAIL *', zh: '电子邮件 *', ar: 'البريد الإلكتروني *', fr: 'E-MAIL *' },
  company: { en: 'COMPANY', zh: '公司', ar: 'الشركة', fr: 'ENTREPRISE' },
  country: { en: 'COUNTRY *', zh: '国家 *', ar: 'الدولة *', fr: 'PAYS *' },
  product: { en: 'PRODUCT OF INTEREST', zh: '感兴趣的产品', ar: 'المنتج المطلوب', fr: 'PRODUIT D\'INTÉRÊT' },
  quantity: { en: 'QUANTITY REQUIRED *', zh: '所需数量 *', ar: 'الكمية المطلوبة *', fr: 'QUANTITÉ REQUISE *' },
  region: { en: 'REGION', zh: '地区', ar: 'المنطقة', fr: 'RÉGION' },
  message: { en: 'ADDITIONAL MESSAGE', zh: '附加信息', ar: 'رسالة إضافية', fr: 'MESSAGE SUPPLÉMENTAIRE' },
  selectRegion: { en: 'Select Region…', zh: '选择地区…', ar: 'اختر المنطقة…', fr: 'Sélectionner la région…' },
  submit: { en: 'Submit Request', zh: '提交请求', ar: 'إرسال الطلب', fr: 'Soumettre la demande' },
  whatsapp: { en: '💬 Send via WhatsApp', zh: '💬 通过WhatsApp发送', ar: '💬 إرسال عبر واتساب', fr: '💬 Envoyer via WhatsApp' },
  or: { en: '— or send directly —', zh: '— 或直接发送 —', ar: '— أو أرسل مباشرة —', fr: '— ou envoyer directement —' },
  successTitle: { en: 'Request Submitted!', zh: '请求已提交！', ar: 'تم إرسال الطلب!', fr: 'Demande soumise!' },
  successMsg: { en: "We'll reply to your email within 24 hours.", zh: '我们将在24小时内回复您的电子邮件。', ar: 'سنرد على بريدك الإلكتروني خلال 24 ساعة.', fr: 'Nous répondrons à votre e-mail dans les 24 heures.' },
  alsoWhatsApp: { en: '💬 Also Send via WhatsApp', zh: '💬 也通过WhatsApp发送', ar: '💬 أرسل أيضاً عبر واتساب', fr: '💬 Envoyer aussi via WhatsApp' },
  sendEmail: { en: '📧 Send via Email', zh: '📧 通过电子邮件发送', ar: '📧 إرسال عبر البريد الإلكتروني', fr: '📧 Envoyer par e-mail' },
  another: { en: 'Submit Another Request', zh: '提交另一个请求', ar: 'إرسال طلب آخر', fr: 'Soumettre une autre demande' },
  namePlaceholder: { en: 'Your full name', zh: '您的全名', ar: 'اسمك الكامل', fr: 'Votre nom complet' },
  emailPlaceholder: { en: 'you@company.com', zh: 'you@company.com', ar: 'you@company.com', fr: 'you@entreprise.com' },
  companyPlaceholder: { en: 'Company Ltd.', zh: '公司有限公司', ar: 'شركة المحدودة', fr: 'Entreprise SARL' },
  countryPlaceholder: { en: 'e.g. UAE, India', zh: '例如：中国、印度', ar: 'مثل: الإمارات، الهند', fr: 'ex. France, Maroc' },
  productPlaceholder: { en: 'e.g. Ecoza Max', zh: '例如：伊科扎Max', ar: 'مثل: إيكوزا ماكس', fr: 'ex. Ecoza Max' },
  qtyPlaceholder: { en: 'e.g. 500 kg/month', zh: '例如：500公斤/月', ar: 'مثل: 500 كيلو/شهر', fr: 'ex. 500 kg/mois' },
  msgPlaceholder: { en: 'Any specific requirements or questions…', zh: '任何具体要求或问题…', ar: 'أي متطلبات أو أسئلة محددة…', fr: 'Toute exigence ou question spécifique…' },
  required: { en: 'Required', zh: '必填', ar: 'مطلوب', fr: 'Requis' },
  validEmail: { en: 'Valid email required', zh: '需要有效的电子邮件', ar: 'البريد الإلكتروني غير صالح', fr: 'Email valide requis' },
};

export default function QuoteScreen() {
  const route = useRoute<any>();
  const C = useAppTheme();
  const { locale } = useTranslation();
  const tr = (key: string) => TRANSLATIONS[key]?.[locale] ?? TRANSLATIONS[key]?.['en'] ?? key;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [product, setProduct] = useState(route.params?.product ?? '');
  const [qty, setQty] = useState('');
  const [message, setMessage] = useState('');
  const [region, setRegion] = useState('');
  const [showRegion, setShowRegion] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = tr('required');
    if (!email.trim() || !email.includes('@')) e.email = tr('validEmail');
    if (!country.trim()) e.country = tr('required');
    if (!qty.trim()) e.qty = tr('required');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const params = { name: name || 'Customer', email, company, product, country, qty };
  const s = makeStyles(C);

  if (submitted) {
    return (
      <View style={s.successContainer}>
        <Text style={s.successIcon}>✅</Text>
        <Text style={s.successTitle}>{tr('successTitle')}</Text>
        <Text style={s.successMsg}>{tr('successMsg')}</Text>
        <TouchableOpacity style={s.btnWA} onPress={() => openWhatsApp(params)}>
          <Text style={s.btnWAText}>{tr('alsoWhatsApp')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.btnEmail} onPress={() => openEmail(params)}>
          <Text style={s.btnEmailText}>{tr('sendEmail')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.btnReset} onPress={() => setSubmitted(false)}>
          <Text style={s.btnResetText}>{tr('another')}</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

        {/* Banner - Green like website */}
        <View style={s.banner}>
          <Text style={s.bannerIcon}>📋</Text>
          <Text style={s.bannerTitle}>{tr('title')}</Text>
          <Text style={s.bannerSub}>{tr('subtitle')}</Text>
        </View>

        <View style={s.form}>
          <Field label={tr('fullName')} value={name} onChange={setName} placeholder={tr('namePlaceholder')} error={errors.name} C={C} />
          <Field label={tr('email')} value={email} onChange={setEmail} placeholder={tr('emailPlaceholder')} keyboardType="email-address" error={errors.email} C={C} />
          <Field label={tr('company')} value={company} onChange={setCompany} placeholder={tr('companyPlaceholder')} C={C} />
          <Field label={tr('country')} value={country} onChange={setCountry} placeholder={tr('countryPlaceholder')} error={errors.country} C={C} />
          <Field label={tr('product')} value={product} onChange={setProduct} placeholder={tr('productPlaceholder')} C={C} />
          <Field label={tr('quantity')} value={qty} onChange={setQty} placeholder={tr('qtyPlaceholder')} error={errors.qty} C={C} />

          {/* Region Picker */}
          <View>
            <Text style={s.label}>{tr('region')}</Text>
            <TouchableOpacity style={s.pickerBtn} onPress={() => setShowRegion(true)}>
              <Text style={region ? s.pickerValue : s.pickerPlaceholder}>
                {region ? REGIONS.find(r => r.value === region)?.label.en : tr('selectRegion')}
              </Text>
              <Text style={s.pickerArrow}>▾</Text>
            </TouchableOpacity>
          </View>

          {/* Message */}
          <View>
            <Text style={s.label}>{tr('message')}</Text>
            <TextInput
              style={[s.input, s.textarea]}
              value={message}
              onChangeText={setMessage}
              placeholder={tr('msgPlaceholder')}
              placeholderTextColor={C.textMuted}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Preview */}
          {name.length > 1 && email.includes('@') && (
            <View style={s.preview}>
              <Text style={s.previewLabel}>💬 WhatsApp message preview</Text>
              <Text style={s.previewText}>{buildWhatsAppMessage(params)}</Text>
            </View>
          )}

          <TouchableOpacity
            style={s.submitBtn}
            onPress={() => { if (validate()) setSubmitted(true); }}
          >
            <Text style={s.submitBtnText}>{tr('submit')}</Text>
          </TouchableOpacity>

          <Text style={s.orText}>{tr('or')}</Text>

          <TouchableOpacity style={s.whatsappBtn} onPress={() => openWhatsApp(params)}>
            <Text style={s.whatsappBtnText}>{tr('whatsapp')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Region Modal */}
      <Modal transparent visible={showRegion} animationType="slide" onRequestClose={() => setShowRegion(false)}>
        <Pressable style={s.modalBackdrop} onPress={() => setShowRegion(false)}>
          <View style={s.modalSheet}>
            <View style={s.modalHandle} />
            <Text style={s.modalTitle}>{tr('region')}</Text>
            {REGIONS.map(r => (
              <TouchableOpacity
                key={r.value}
                style={[s.modalItem, r.value === region && s.modalItemActive]}
                onPress={() => { setRegion(r.value); setShowRegion(false); }}
              >
                <Text style={[s.modalItemText, r.value === region && s.modalItemTextActive]}>
                  {r.label[locale as keyof typeof r.label] ?? r.label.en}
                </Text>
                {r.value === region && <Text style={{ color: C.primary }}>✓</Text>}
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

function Field({ label, value, onChange, placeholder, keyboardType, error, C }: any) {
  const s = makeStyles(C);
  return (
    <View>
      <Text style={s.label}>{label}</Text>
      <TextInput
        style={[s.input, error && s.inputError]}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={C.textMuted}
        keyboardType={keyboardType}
        autoCapitalize="none"
      />
      {error && <Text style={s.errorText}>{error}</Text>}
    </View>
  );
}

function makeStyles(C: any) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: C.bg },

    banner: {
      backgroundColor: C.primary,
      padding: Spacing.base, paddingTop: 60, paddingBottom: Spacing['3xl'],
      alignItems: 'center', gap: Spacing.sm,
    },
    bannerIcon: { fontSize: 48 },
    bannerTitle: { fontSize: Typography['2xl'], fontWeight: '800', color: '#ffffff' },
    bannerSub: { fontSize: Typography.sm, color: 'rgba(255,255,255,0.85)' },

    form: { padding: Spacing.base, gap: Spacing.base, paddingBottom: 100 },
    label: {
      fontSize: Typography.xs, fontWeight: '700', color: C.textMuted,
      textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 5,
    },
    input: {
      backgroundColor: C.bgCard, borderWidth: 1, borderColor: C.border,
      borderRadius: Radius.lg, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
      fontSize: Typography.base, color: C.textPrimary,
    },
    inputError: { borderColor: '#ef4444' },
    textarea: { minHeight: 100, textAlignVertical: 'top' },
    errorText: { fontSize: Typography.xs, color: '#ef4444', marginTop: 3 },
    pickerBtn: {
      flexDirection: 'row', alignItems: 'center',
      backgroundColor: C.bgCard, borderWidth: 1, borderColor: C.border,
      borderRadius: Radius.lg, paddingHorizontal: Spacing.base, paddingVertical: Spacing.md,
    },
    pickerValue: { flex: 1, fontSize: Typography.base, color: C.textPrimary },
    pickerPlaceholder: { flex: 1, fontSize: Typography.base, color: C.textMuted },
    pickerArrow: { fontSize: 14, color: C.textMuted },
    preview: {
      backgroundColor: '#25D36610', borderWidth: 1,
      borderColor: '#25D36630', borderRadius: Radius.xl, padding: Spacing.base, gap: Spacing.sm,
    },
    previewLabel: { fontSize: Typography.xs, fontWeight: '600', color: '#25D366' },
    previewText: { fontSize: Typography.xs, color: C.textSecondary, lineHeight: 18 },
    orText: { textAlign: 'center', fontSize: Typography.xs, color: C.textMuted },
    submitBtn: {
      backgroundColor: C.primary, borderRadius: Radius.lg,
      paddingVertical: Spacing.md, alignItems: 'center',
    },
    submitBtnText: { color: '#ffffff', fontWeight: '700', fontSize: Typography.base },
    whatsappBtn: {
      backgroundColor: '#25D366', borderRadius: Radius.lg,
      paddingVertical: Spacing.md, alignItems: 'center',
    },
    whatsappBtnText: { color: '#ffffff', fontWeight: '700', fontSize: Typography.base },

    successContainer: {
      flex: 1, alignItems: 'center', justifyContent: 'center',
      padding: Spacing['2xl'], gap: Spacing.base, backgroundColor: C.bg,
    },
    successIcon: { fontSize: 72 },
    successTitle: { fontSize: Typography['2xl'], fontWeight: '800', color: C.textPrimary },
    successMsg: { fontSize: Typography.base, color: C.textSecondary, textAlign: 'center' },
    btnWA: {
      width: '100%', backgroundColor: '#25D366', borderRadius: Radius.lg,
      paddingVertical: Spacing.md, alignItems: 'center',
    },
    btnWAText: { color: '#ffffff', fontWeight: '600', fontSize: Typography.base },
    btnEmail: {
      width: '100%', borderWidth: 1, borderColor: C.borderLight,
      borderRadius: Radius.lg, paddingVertical: Spacing.md, alignItems: 'center',
    },
    btnEmailText: { color: C.textGreen, fontWeight: '600', fontSize: Typography.base },
    btnReset: { paddingVertical: Spacing.sm },
    btnResetText: { color: C.textMuted, fontSize: Typography.sm },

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
    modalTitle: { fontSize: Typography.lg, fontWeight: '700', color: C.textPrimary, marginBottom: Spacing.base },
    modalItem: {
      flexDirection: 'row', alignItems: 'center',
      paddingVertical: Spacing.md, paddingHorizontal: Spacing.sm,
      borderRadius: Radius.lg, marginBottom: 2,
    },
    modalItemActive: { backgroundColor: C.bgSurface },
    modalItemText: { flex: 1, fontSize: Typography.base, color: C.textSecondary },
    modalItemTextActive: { color: C.textPrimary, fontWeight: '600' },
  });
}