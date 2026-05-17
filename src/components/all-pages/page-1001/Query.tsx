'use client';

import CobbleSectionQuery from '../shared/CobbleSectionQuery';

import { defaultDataPage1001, type Section1001Props } from './data';

const QueryPage1001 = ({ data }: Section1001Props) => <CobbleSectionQuery data={data} defaultData={defaultDataPage1001} />;

export default QueryPage1001;
