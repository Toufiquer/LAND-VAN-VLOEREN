'use client';

import { useEffect, useState } from 'react';
import { FileCode2, Image as ImageIcon, Link2, Palette, Save, Type } from 'lucide-react';

import ImageUploadManagerSingle from '@/components/dashboard-ui/ImageUploadManagerSingle';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import type { CobbleSectionData } from './cobble-section-types';

interface CobbleSectionMutationProps<TData extends CobbleSectionData> {
  data?: TData;
  defaultData: TData;
  title: string;
  onSubmit: (values: TData) => void;
}

const normalizeData = <TData extends CobbleSectionData>(data: TData | undefined, defaultData: TData): TData => {
  if (!data?.html || !data?.styles) return defaultData;
  return {
    ...defaultData,
    ...data,
    textFields: data.textFields?.length ? data.textFields : defaultData.textFields,
    imageFields: data.imageFields?.length ? data.imageFields : defaultData.imageFields,
    linkFields: data.linkFields?.length ? data.linkFields : defaultData.linkFields,
    styleFields: data.styleFields?.length ? data.styleFields : defaultData.styleFields,
  };
};

const CobbleSectionMutation = <TData extends CobbleSectionData>({ data, defaultData, title, onSubmit }: CobbleSectionMutationProps<TData>) => {
  const [formData, setFormData] = useState<TData>(defaultData);

  useEffect(() => {
    setFormData(normalizeData(data, defaultData));
  }, [data, defaultData]);

  const updateField = <K extends keyof TData>(field: K, value: TData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const updateArrayItem = <K extends 'textFields' | 'imageFields' | 'linkFields' | 'styleFields'>(field: K, index: number, key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, itemIndex) => (itemIndex === index ? { ...item, [key]: value } : item)),
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-4 text-zinc-100 md:p-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-zinc-800 bg-zinc-900/80 p-6">
          <div className="rounded-lg bg-amber-500/10 p-2"><FileCode2 className="text-amber-400" size={24} /></div>
          <div><h2 className="text-xl font-bold text-white">{title}</h2><p className="text-sm text-zinc-400">Update every editable text, image, link, inline style, and scoped CSS value for this section.</p></div>
        </div>
        <div className="grid gap-6 p-6">
          <div className="grid gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5 md:grid-cols-3">
            <div className="space-y-2"><Label>Page UID</Label><Input value={formData.pageUid} onChange={event => updateField('pageUid', event.target.value as TData['pageUid'])} className="border-zinc-800 bg-zinc-900" /></div>
            <div className="space-y-2"><Label>Section UID</Label><Input value={formData.sectionUid} onChange={event => updateField('sectionUid', event.target.value as TData['sectionUid'])} className="border-zinc-800 bg-zinc-900" /></div>
            <div className="space-y-2"><Label>Page Name</Label><Input value={formData.pageName} onChange={event => updateField('pageName', event.target.value as TData['pageName'])} className="border-zinc-800 bg-zinc-900" /></div>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5">
            <div className="mb-4 flex items-center gap-2"><Type size={18} className="text-amber-300" /><h3 className="font-semibold text-white">Text Fields</h3></div>
            <div className="grid gap-4 md:grid-cols-2">{formData.textFields.map((field, index) => (<div key={field.id} className="space-y-2"><Label className="text-zinc-400">{field.label}</Label><Textarea value={field.value} onChange={event => updateArrayItem('textFields', index, 'value', event.target.value)} className="min-h-20 resize-y border-zinc-800 bg-zinc-900" /></div>))}</div>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5">
            <div className="mb-4 flex items-center gap-2"><ImageIcon size={18} className="text-amber-300" /><h3 className="font-semibold text-white">Images</h3></div>
            <div className="grid gap-5 md:grid-cols-2">{formData.imageFields.map((field, index) => (<div key={field.id} className="space-y-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4"><Label className="text-zinc-300">{field.label}</Label><Input value={field.src} onChange={event => updateArrayItem('imageFields', index, 'src', event.target.value)} className="border-zinc-800 bg-zinc-950" /><ImageUploadManagerSingle value={field.src} onChange={url => updateArrayItem('imageFields', index, 'src', url)} /><Input value={field.alt} onChange={event => updateArrayItem('imageFields', index, 'alt', event.target.value)} placeholder="Alt text" className="border-zinc-800 bg-zinc-950" /></div>))}</div>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5"><div className="mb-4 flex items-center gap-2"><Link2 size={18} className="text-amber-300" /><h3 className="font-semibold text-white">Links</h3></div><div className="space-y-4">{formData.linkFields.map((field, index) => (<div key={field.id} className="space-y-2"><Label className="text-zinc-400">{field.label}</Label><Input value={field.href} onChange={event => updateArrayItem('linkFields', index, 'href', event.target.value)} className="border-zinc-800 bg-zinc-900" /></div>))}</div></div>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5"><div className="mb-4 flex items-center gap-2"><Palette size={18} className="text-amber-300" /><h3 className="font-semibold text-white">Inline Styles</h3></div><div className="space-y-4">{formData.styleFields.map((field, index) => (<div key={field.id} className="space-y-2"><Label className="text-zinc-400">{field.label}</Label><Textarea value={field.value} onChange={event => updateArrayItem('styleFields', index, 'value', event.target.value)} className="min-h-20 border-zinc-800 bg-zinc-900 font-mono text-xs" /></div>))}</div></div>
          </div>
          <div className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5"><Label>Scoped CSS</Label><Textarea value={formData.styles} onChange={event => updateField('styles', event.target.value as TData['styles'])} className="min-h-80 resize-y border-zinc-800 bg-zinc-900 font-mono text-xs leading-5" /></div>
        </div>
        <div className="flex justify-end border-t border-zinc-800 bg-zinc-900/80 p-6"><Button onClick={() => onSubmit(formData)} variant="outlineGlassy" size="sm"><Save className="mr-2 h-4 w-4" />Save Changes</Button></div>
      </div>
    </div>
  );
};

export default CobbleSectionMutation;
