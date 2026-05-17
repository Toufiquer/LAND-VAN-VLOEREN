'use client';

import CobbleSectionQuery from '../shared/CobbleSectionQuery';

import { defaultDataPage1006, type Section1006Props } from './data';

const QueryPage1006 = ({ data }: Section1006Props) => <CobbleSectionQuery data={data} defaultData={defaultDataPage1006} />;

export default QueryPage1006;
