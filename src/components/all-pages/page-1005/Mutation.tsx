'use client';

import CobbleSectionMutation from '../shared/CobbleSectionMutation';

import { defaultDataPage1005, type ISection1005Data } from './data';

export interface SectionFormProps {
  data?: ISection1005Data;
  onSubmit: (values: ISection1005Data) => void;
}

const MutationPage1005 = ({ data, onSubmit }: SectionFormProps) => (
  <CobbleSectionMutation data={data} defaultData={defaultDataPage1005} title="Edit Home Section 5" onSubmit={onSubmit} />
);

export default MutationPage1005;
