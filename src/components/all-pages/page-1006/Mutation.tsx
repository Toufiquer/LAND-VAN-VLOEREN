'use client';

import CobbleSectionMutation from '../shared/CobbleSectionMutation';

import { defaultDataPage1006, type ISection1006Data } from './data';

export interface SectionFormProps {
  data?: ISection1006Data;
  onSubmit: (values: ISection1006Data) => void;
}

const MutationPage1006 = ({ data, onSubmit }: SectionFormProps) => (
  <CobbleSectionMutation data={data} defaultData={defaultDataPage1006} title="Edit Home Section 6" onSubmit={onSubmit} />
);

export default MutationPage1006;
