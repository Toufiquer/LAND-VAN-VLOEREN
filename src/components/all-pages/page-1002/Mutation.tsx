'use client';

import CobbleSectionMutation from '../shared/CobbleSectionMutation';

import { defaultDataPage1002, type ISection1002Data } from './data';

export interface SectionFormProps {
  data?: ISection1002Data;
  onSubmit: (values: ISection1002Data) => void;
}

const MutationPage1002 = ({ data, onSubmit }: SectionFormProps) => (
  <CobbleSectionMutation data={data} defaultData={defaultDataPage1002} title="Edit Home Section 2" onSubmit={onSubmit} />
);

export default MutationPage1002;
