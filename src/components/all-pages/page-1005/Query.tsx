'use client';

import CobbleSectionQuery from '../shared/CobbleSectionQuery';

import { defaultDataPage1005, type Section1005Props } from './data';

const QueryPage1005 = ({ data }: Section1005Props) => <CobbleSectionQuery data={data} defaultData={defaultDataPage1005} />;

export default QueryPage1005;
