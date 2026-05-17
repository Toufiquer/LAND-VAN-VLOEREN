'use client';

import CobbleSectionMutation from '../shared/CobbleSectionMutation';

import { defaultDataPage1003, type ISection1003Data } from './data';

export interface SectionFormProps {
  data?: ISection1003Data;
  onSubmit: (values: ISection1003Data) => void;
}

const MutationPage1003 = ({ data, onSubmit }: SectionFormProps) => (
  <CobbleSectionMutation data={data} defaultData={defaultDataPage1003} title="Edit Home Section 3" onSubmit={onSubmit} />
);

export default MutationPage1003;
