'use client';

import CobbleSectionQuery from '../shared/CobbleSectionQuery';

import { defaultDataPage1007, type Section1007Props } from './data';

const QueryPage1007 = ({ data }: Section1007Props) => <CobbleSectionQuery data={data} defaultData={defaultDataPage1007} />;

export default QueryPage1007;
