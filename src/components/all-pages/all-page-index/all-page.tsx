/*
|-----------------------------------------
| setting up AllPages for the App
| @author: Toufiquer Rahman<toufiquer.0@gmail.com>
| @copyright: Toufiquer, April, 2026
|-----------------------------------------
*/

import { defaultDataPage1 } from '../page-1/data';
import { defaultDataPage101 } from '../page-101/data';
import { defaultDataPage1001 } from '../page-1001/data';
import { defaultDataPage1002 } from '../page-1002/data';
import { defaultDataPage1003 } from '../page-1003/data';
import { defaultDataPage1004 } from '../page-1004/data';
import { defaultDataPage1005 } from '../page-1005/data';
import { defaultDataPage1006 } from '../page-1006/data';
import { defaultDataPage1007 } from '../page-1007/data';
import { defaultDataPage1008 } from '../page-1008/data';
import { defaultDataPage1009 } from '../page-1009/data';
import { defaultDataPage2 } from '../page-2/data';
import { defaultDataPage3 } from '../page-3/data';
import { defaultDataPage4 } from '../page-4/data';
import { defaultDataPage5 } from '../page-5/data';

import MutationPage1 from '../page-1/Mutation';
import MutationPage101 from '../page-101/Mutation';
import MutationPage1001 from '../page-1001/Mutation';
import MutationPage1002 from '../page-1002/Mutation';
import MutationPage1003 from '../page-1003/Mutation';
import MutationPage1004 from '../page-1004/Mutation';
import MutationPage1005 from '../page-1005/Mutation';
import MutationPage1006 from '../page-1006/Mutation';
import MutationPage1007 from '../page-1007/Mutation';
import MutationPage1008 from '../page-1008/Mutation';
import MutationPage1009 from '../page-1009/Mutation';
import MutationPage2 from '../page-2/Mutation';
import MutationPage3 from '../page-3/Mutation';
import MutationPage4 from '../page-4/Mutation';
import MutationPage5 from '../page-5/Mutation';

import QueryPage1 from '../page-1/Query';
import QueryPage101 from '../page-101/Query';
import QueryPage1001 from '../page-1001/Query';
import QueryPage1002 from '../page-1002/Query';
import QueryPage1003 from '../page-1003/Query';
import QueryPage1004 from '../page-1004/Query';
import QueryPage1005 from '../page-1005/Query';
import QueryPage1006 from '../page-1006/Query';
import QueryPage1007 from '../page-1007/Query';
import QueryPage1008 from '../page-1008/Query';
import QueryPage1009 from '../page-1009/Query';
import QueryPage2 from '../page-2/Query';
import QueryPage3 from '../page-3/Query';
import QueryPage4 from '../page-4/Query';
import QueryPage5 from '../page-5/Query';

export const allPageCagegory = ['Page', 'Details', 'Home Sections'];

export const AllPages = {
  'page-uid-1': { name: 'Home', category: allPageCagegory[0], mutation: MutationPage1, query: QueryPage1, data: defaultDataPage1 },
  'page-uid-101': { name: 'Details', category: allPageCagegory[1], mutation: MutationPage101, query: QueryPage101, data: defaultDataPage101 },
  'page-uid-2': { name: 'About', category: allPageCagegory[0], mutation: MutationPage2, query: QueryPage2, data: defaultDataPage2 },
  'page-uid-3': { name: 'Contact', category: allPageCagegory[0], mutation: MutationPage3, query: QueryPage3, data: defaultDataPage3 },
  'page-uid-4': { name: 'Privacy & Policy', category: allPageCagegory[0], mutation: MutationPage4, query: QueryPage4, data: defaultDataPage4 },
  'page-uid-5': { name: 'Terms & Conditions', category: allPageCagegory[0], mutation: MutationPage5, query: QueryPage5, data: defaultDataPage5 },
  'page-uid-1001': { name: 'Home Section 1', category: allPageCagegory[2], mutation: MutationPage1001, query: QueryPage1001, data: defaultDataPage1001 },
  'page-uid-1002': { name: 'Home Section 2', category: allPageCagegory[2], mutation: MutationPage1002, query: QueryPage1002, data: defaultDataPage1002 },
  'page-uid-1003': { name: 'Home Section 3', category: allPageCagegory[2], mutation: MutationPage1003, query: QueryPage1003, data: defaultDataPage1003 },
  'page-uid-1004': { name: 'Home Section 4', category: allPageCagegory[2], mutation: MutationPage1004, query: QueryPage1004, data: defaultDataPage1004 },
  'page-uid-1005': { name: 'Home Section 5', category: allPageCagegory[2], mutation: MutationPage1005, query: QueryPage1005, data: defaultDataPage1005 },
  'page-uid-1006': { name: 'Home Section 6', category: allPageCagegory[2], mutation: MutationPage1006, query: QueryPage1006, data: defaultDataPage1006 },
  'page-uid-1007': { name: 'Home Section 7', category: allPageCagegory[2], mutation: MutationPage1007, query: QueryPage1007, data: defaultDataPage1007 },
  'page-uid-1008': { name: 'Home Section 8', category: allPageCagegory[2], mutation: MutationPage1008, query: QueryPage1008, data: defaultDataPage1008 },
  'page-uid-1009': { name: 'Home Section 9', category: allPageCagegory[2], mutation: MutationPage1009, query: QueryPage1009, data: defaultDataPage1009 },
};

export const AllPagesKeys = Object.keys(AllPages);
