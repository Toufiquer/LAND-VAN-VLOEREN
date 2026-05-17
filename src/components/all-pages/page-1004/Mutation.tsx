'use client';

import CobbleSectionMutation from '../shared/CobbleSectionMutation';

import { defaultDataPage1004, type ISection1004Data } from './data';

export interface SectionFormProps {
  data?: ISection1004Data;
  onSubmit: (values: ISection1004Data) => void;
}

const MutationPage1004 = ({ data, onSubmit }: SectionFormProps) => (
  <CobbleSectionMutation data={data} defaultData={defaultDataPage1004} title="Edit Home Section 4" onSubmit={onSubmit} />
);

export default MutationPage1004;
