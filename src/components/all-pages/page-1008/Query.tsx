'use client';

import CobbleSectionQuery from '../shared/CobbleSectionQuery';

import { defaultDataPage1008, type Section1008Props } from './data';

const QueryPage1008 = ({ data }: Section1008Props) => <CobbleSectionQuery data={data} defaultData={defaultDataPage1008} />;

export default QueryPage1008;
