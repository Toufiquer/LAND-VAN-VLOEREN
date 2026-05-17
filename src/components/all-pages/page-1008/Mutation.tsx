'use client';

import CobbleSectionMutation from '../shared/CobbleSectionMutation';

import { defaultDataPage1008, type ISection1008Data } from './data';

export interface SectionFormProps {
  data?: ISection1008Data;
  onSubmit: (values: ISection1008Data) => void;
}

const MutationPage1008 = ({ data, onSubmit }: SectionFormProps) => (
  <CobbleSectionMutation data={data} defaultData={defaultDataPage1008} title="Edit Home Section 8" onSubmit={onSubmit} />
);

export default MutationPage1008;
