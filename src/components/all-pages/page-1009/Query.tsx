'use client';

import CobbleSectionQuery from '../shared/CobbleSectionQuery';

import { defaultDataPage1009, type Section1009Props } from './data';

const QueryPage1009 = ({ data }: Section1009Props) => <CobbleSectionQuery data={data} defaultData={defaultDataPage1009} />;

export default QueryPage1009;
