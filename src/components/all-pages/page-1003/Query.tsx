'use client';

import CobbleSectionQuery from '../shared/CobbleSectionQuery';

import { defaultDataPage1003, type Section1003Props } from './data';

const QueryPage1003 = ({ data }: Section1003Props) => <CobbleSectionQuery data={data} defaultData={defaultDataPage1003} />;

export default QueryPage1003;
