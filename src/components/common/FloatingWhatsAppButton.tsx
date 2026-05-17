/*
|-----------------------------------------
| setting up Floating WhatsApp Button
|-----------------------------------------
*/

import { FaWhatsapp } from 'react-icons/fa';

import { cn } from '@/lib/utils';
import { IWhatsAppSettings } from '@/app/api/whatsapp-settings/model';

type FloatingWhatsAppButtonProps = {
  settings: Pick<IWhatsAppSettings, 'isEnabled' | 'phoneNumber' | 'message' | 'label' | 'position' | 'bgColor' | 'textColor'> | null;
};

const cleanPhoneNumber = (phoneNumber: string) => phoneNumber.replace(/[^\d]/g, '');

export default function FloatingWhatsAppButton({ settings }: FloatingWhatsAppButtonProps) {
  if (!settings?.isEnabled || !settings.phoneNumber) return null;

  const phoneNumber = cleanPhoneNumber(settings.phoneNumber);
  if (!phoneNumber) return null;

  const href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(settings.message || '')}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={settings.label || 'Open WhatsApp'}
      className={cn(
        'fixed bottom-5 z-50 flex h-14 min-w-14 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-green-500/30 focus:outline-none focus:ring-4 focus:ring-green-400/30 md:bottom-8',
        settings.position === 'bottom-left' ? 'left-5 md:left-8' : 'right-5 md:right-8',
      )}
      style={{
        backgroundColor: settings.bgColor || '#25D366',
        color: settings.textColor || '#FFFFFF',
      }}
    >
      <FaWhatsapp className="h-7 w-7" />
      <span className="hidden sm:inline">{settings.label || 'WhatsApp'}</span>
    </a>
  );
}
