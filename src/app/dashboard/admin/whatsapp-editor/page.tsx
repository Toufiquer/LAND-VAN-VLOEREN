/*
|-----------------------------------------
| setting up WhatsApp Editor Page
|-----------------------------------------
*/

'use client';

import React, { useEffect, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { Save, Loader2, MessageCircle, Phone, Type, Palette, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type WhatsAppButtonPosition = 'bottom-right' | 'bottom-left';

interface WhatsAppSettingsState {
  isEnabled: boolean;
  phoneNumber: string;
  message: string;
  label: string;
  position: WhatsAppButtonPosition;
  bgColor: string;
  textColor: string;
}

const defaultSettings: WhatsAppSettingsState = {
  isEnabled: true,
  phoneNumber: '31612345678',
  message: 'Hello, I want to know more about your flooring services.',
  label: 'WhatsApp',
  position: 'bottom-right',
  bgColor: '#25D366',
  textColor: '#FFFFFF',
};

const FieldLabel = ({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) => (
  <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/70">
    {icon}
    {children}
  </label>
);

const TextInput = ({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) => (
  <input
    value={value}
    onChange={e => onChange(e.target.value)}
    placeholder={placeholder}
    className="h-12 w-full rounded-sm border border-white/20 bg-white/5 px-4 text-sm font-bold text-white outline-none transition-all placeholder:text-white/20 focus:border-emerald-300/70"
  />
);

const ColorInput = ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => (
  <div className="space-y-3">
    <FieldLabel icon={<Palette className="h-3.5 w-3.5" />}>{label}</FieldLabel>
    <div className="flex h-12 items-center gap-3 rounded-sm border border-white/20 bg-white/5 px-3">
      <input type="color" value={value} onChange={e => onChange(e.target.value)} className="h-8 w-10 cursor-pointer rounded-sm border-0 bg-transparent p-0" />
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        className="min-w-0 flex-1 bg-transparent text-xs font-black uppercase text-white/70 outline-none"
      />
    </div>
  </div>
);

export default function WhatsAppEditorPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<WhatsAppSettingsState>(defaultSettings);

  useEffect(() => {
    fetch('/api/whatsapp-settings')
      .then(res => res.json())
      .then(data => {
        if (data && !data.error) {
          setSettings({
            ...defaultSettings,
            ...data,
            position: data.position === 'bottom-left' ? 'bottom-left' : 'bottom-right',
          });
        }
      })
      .catch(() => toast.error('Failed to load WhatsApp settings'))
      .finally(() => setLoading(false));
  }, []);

  const updateSettings = <K extends keyof WhatsAppSettingsState>(field: K, value: WhatsAppSettingsState[K]) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/whatsapp-settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });

      if (!res.ok) throw new Error('Failed to save');

      const data = await res.json();
      setSettings({
        ...defaultSettings,
        ...data,
        position: data.position === 'bottom-left' ? 'bottom-left' : 'bottom-right',
      });
      toast.success('WhatsApp settings updated');
    } catch {
      toast.error('Update failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <Loader2 className="h-10 w-10 animate-spin text-emerald-300/70" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 p-4 text-white md:p-8">
      <ToastContainer position="bottom-right" theme="dark" hideProgressBar />

      <div className="mx-auto grid max-w-6xl gap-8 xl:grid-cols-[1fr_380px]">
        <section className="space-y-8">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">WhatsApp Editor</h1>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.25em] text-white/35">Floating contact button settings</p>
            </div>
            <Button onClick={handleSave} disabled={saving} className="rounded-sm bg-emerald-500 text-white hover:bg-emerald-600">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Settings
            </Button>
          </header>

          <div className="rounded-sm border border-white/15 bg-white/5 p-5 shadow-2xl md:p-8">
            <div className="flex items-center justify-between gap-4 rounded-sm border border-emerald-300/20 bg-emerald-400/10 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-emerald-400/20 text-emerald-200">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-black uppercase tracking-wider text-white">Display Button</p>
                  <p className="text-xs text-white/45">Show or hide the floating WhatsApp button on the home page.</p>
                </div>
              </div>
              <Switch
                checked={settings.isEnabled}
                onCheckedChange={checked => updateSettings('isEnabled', checked)}
                className="h-6 w-11 data-[state=checked]:bg-emerald-500 data-[state=unchecked]:bg-white/20"
              />
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <FieldLabel icon={<Phone className="h-3.5 w-3.5" />}>WhatsApp Number</FieldLabel>
                <TextInput value={settings.phoneNumber} onChange={value => updateSettings('phoneNumber', value)} placeholder="31612345678" />
              </div>

              <div className="space-y-3">
                <FieldLabel icon={<Type className="h-3.5 w-3.5" />}>Button Text</FieldLabel>
                <TextInput value={settings.label} onChange={value => updateSettings('label', value)} placeholder="WhatsApp" />
              </div>

              <div className="space-y-3 md:col-span-2">
                <FieldLabel icon={<MessageCircle className="h-3.5 w-3.5" />}>Default Message</FieldLabel>
                <textarea
                  value={settings.message}
                  onChange={e => updateSettings('message', e.target.value)}
                  rows={5}
                  placeholder="Write default WhatsApp message"
                  className="w-full resize-none rounded-sm border border-white/20 bg-white/5 p-4 text-sm font-bold text-white outline-none transition-all placeholder:text-white/20 focus:border-emerald-300/70"
                />
              </div>

              <ColorInput label="Button Color" value={settings.bgColor} onChange={value => updateSettings('bgColor', value)} />
              <ColorInput label="Text Color" value={settings.textColor} onChange={value => updateSettings('textColor', value)} />

              <div className="space-y-3 md:col-span-2">
                <FieldLabel icon={<MapPin className="h-3.5 w-3.5" />}>Button Position</FieldLabel>
                <div className="grid grid-cols-2 gap-3">
                  {(['bottom-right', 'bottom-left'] as const).map(position => (
                    <button
                      key={position}
                      type="button"
                      onClick={() => updateSettings('position', position)}
                      className={cn(
                        'h-12 rounded-sm border text-xs font-black uppercase tracking-widest transition-all',
                        settings.position === position
                          ? 'border-emerald-300 bg-emerald-400/20 text-emerald-100'
                          : 'border-white/15 bg-white/5 text-white/50 hover:border-white/30',
                      )}
                    >
                      {position.replace('-', ' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="rounded-sm border border-white/15 bg-white/5 p-5 shadow-2xl">
          <div className="mb-5 flex items-center justify-between">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-white/45">Preview</p>
            <span className={cn('rounded-sm px-2 py-1 text-[10px] font-black uppercase', settings.isEnabled ? 'bg-emerald-400/15 text-emerald-200' : 'bg-white/10 text-white/40')}>
              {settings.isEnabled ? 'Visible' : 'Hidden'}
            </span>
          </div>

          <div className="relative h-[520px] overflow-hidden rounded-sm border border-white/10 bg-gradient-to-b from-slate-900 to-black">
            <div className="grid grid-cols-2 gap-4 p-6 opacity-25">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="h-24 rounded-sm border border-white/10 bg-white/10" />
              ))}
            </div>

            {settings.isEnabled && (
              <div
                className={cn(
                  'absolute bottom-5 flex h-14 min-w-14 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold shadow-2xl',
                  settings.position === 'bottom-left' ? 'left-5' : 'right-5',
                )}
                style={{ backgroundColor: settings.bgColor, color: settings.textColor }}
              >
                <FaWhatsapp className="h-7 w-7" />
                <span>{settings.label || 'WhatsApp'}</span>
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
