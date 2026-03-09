export function buildWhatsAppMessage(p: { name: string; email: string; company?: string; product?: string; country?: string; qty?: string }) {
  return `Hello Kriya Team,\n\nI would like to request a quote.\n\nName: ${p.name}\nEmail: ${p.email}${p.company ? `\nCompany: ${p.company}` : ''}${p.product ? `\nProduct: ${p.product}` : ''}${p.country ? `\nCountry: ${p.country}` : ''}${p.qty ? `\nQuantity: ${p.qty}` : ''}\n\nPlease share pricing and availability.\n\nThank you.`;
}
export function openWhatsApp(p: any) {
  const { Linking } = require('react-native');
  Linking.openURL(`https://wa.me/916385848466?text=${encodeURIComponent(buildWhatsAppMessage(p))}`);
}
export function openEmail(p: any) {
  const { Linking } = require('react-native');
  Linking.openURL(`mailto:info@kriyabiotech.com?subject=Quote Request - ${p.product || 'Products'}&body=${encodeURIComponent(buildWhatsAppMessage(p))}`);
}
export function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}