'use client';

import { useEffect, useState } from 'react';
import { FileCode2, Save } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

import type { ISection1Data } from './data';
import { defaultDataPage1 } from './data';

export interface SectionFormProps {
  data?: ISection1Data;
  onSubmit: (values: ISection1Data) => void;
}

const normalizeData = (data?: ISection1Data) => (data?.html && data?.styles ? data : defaultDataPage1);

const MutationPage1 = ({ data, onSubmit }: SectionFormProps) => {
  const [formData, setFormData] = useState<ISection1Data>(defaultDataPage1);

  useEffect(() => {
    setFormData(normalizeData(data));
  }, [data]);

  const updateField = (field: keyof ISection1Data, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-4 text-zinc-100 md:p-8">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 shadow-2xl">
        <div className="flex items-center gap-3 border-b border-zinc-800 bg-zinc-900/80 p-6">
          <div className="rounded-lg bg-amber-500/10 p-2">
            <FileCode2 className="text-amber-400" size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Edit Home Page</h2>
            <p className="text-sm text-zinc-400">Edit the copied demo body and scoped styles. Menu and footer are not included.</p>
          </div>
        </div>

        <div className="grid gap-6 p-6">
          <div className="grid gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Page UID</Label>
              <Input value={formData.pageUid} onChange={event => updateField('pageUid', event.target.value)} className="border-zinc-800 bg-zinc-900" />
            </div>
            <div className="space-y-2">
              <Label>Page Name</Label>
              <Input value={formData.pageName} onChange={event => updateField('pageName', event.target.value)} className="border-zinc-800 bg-zinc-900" />
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5">
            <Label>HTML Body</Label>
            <Textarea
              value={formData.html}
              onChange={event => updateField('html', event.target.value)}
              className="min-h-[420px] resize-y border-zinc-800 bg-zinc-900 font-mono text-xs leading-5"
            />
          </div>

          <div className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-950/30 p-5">
            <Label>Scoped CSS</Label>
            <Textarea
              value={formData.styles}
              onChange={event => updateField('styles', event.target.value)}
              className="min-h-[420px] resize-y border-zinc-800 bg-zinc-900 font-mono text-xs leading-5"
            />
          </div>
        </div>

        <div className="flex justify-end border-t border-zinc-800 bg-zinc-900/80 p-6">
          <Button onClick={() => onSubmit(formData)} variant="outlineGlassy" size="sm">
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MutationPage1;
