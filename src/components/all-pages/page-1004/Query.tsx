'use client';

import CobbleSectionQuery from '../shared/CobbleSectionQuery';

import { defaultDataPage1004, type Section1004Props } from './data';

const QueryPage1004 = ({ data }: Section1004Props) => <CobbleSectionQuery data={data} defaultData={defaultDataPage1004} />;

export default QueryPage1004;
