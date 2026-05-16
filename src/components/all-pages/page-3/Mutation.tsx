'use client';

import PageTemplateMutation from '../shared/PageTemplateMutation';

import type { ISection3Data } from './data';
import { defaultDataPage3 } from './data';

export interface SectionFormProps {
  data?: ISection3Data;
  onSubmit: (values: ISection3Data) => void;
}

const MutationPage3 = ({ data, onSubmit }: SectionFormProps) => {
  return <PageTemplateMutation data={data} fallbackData={defaultDataPage3} title="Edit Contact Page" onSubmit={onSubmit} />;
};

export default MutationPage3;
