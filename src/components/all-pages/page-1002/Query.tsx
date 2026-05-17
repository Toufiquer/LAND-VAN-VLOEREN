'use client';

import CobbleSectionQuery from '../shared/CobbleSectionQuery';

import { defaultDataPage1002, type Section1002Props } from './data';

const QueryPage1002 = ({ data }: Section1002Props) => <CobbleSectionQuery data={data} defaultData={defaultDataPage1002} />;

export default QueryPage1002;
