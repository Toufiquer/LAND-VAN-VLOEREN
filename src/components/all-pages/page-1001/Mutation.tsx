'use client';

import CobbleSectionMutation from '../shared/CobbleSectionMutation';

import { defaultDataPage1001, type ISection1001Data } from './data';

export interface SectionFormProps {
  data?: ISection1001Data;
  onSubmit: (values: ISection1001Data) => void;
}

const MutationPage1001 = ({ data, onSubmit }: SectionFormProps) => (
  <CobbleSectionMutation data={data} defaultData={defaultDataPage1001} title="Edit Home Section 1" onSubmit={onSubmit} />
);

export default MutationPage1001;
