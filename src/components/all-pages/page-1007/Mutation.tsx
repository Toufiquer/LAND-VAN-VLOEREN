'use client';

import CobbleSectionMutation from '../shared/CobbleSectionMutation';

import { defaultDataPage1007, type ISection1007Data } from './data';

export interface SectionFormProps {
  data?: ISection1007Data;
  onSubmit: (values: ISection1007Data) => void;
}

const MutationPage1007 = ({ data, onSubmit }: SectionFormProps) => (
  <CobbleSectionMutation data={data} defaultData={defaultDataPage1007} title="Edit Home Section 7" onSubmit={onSubmit} />
);

export default MutationPage1007;
