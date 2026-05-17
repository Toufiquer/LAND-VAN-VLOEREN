'use client';

import CobbleSectionMutation from '../shared/CobbleSectionMutation';

import { defaultDataPage1009, type ISection1009Data } from './data';

export interface SectionFormProps {
  data?: ISection1009Data;
  onSubmit: (values: ISection1009Data) => void;
}

const MutationPage1009 = ({ data, onSubmit }: SectionFormProps) => (
  <CobbleSectionMutation data={data} defaultData={defaultDataPage1009} title="Edit Home Section 9" onSubmit={onSubmit} />
);

export default MutationPage1009;
