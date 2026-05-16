import PageTemplateQuery from '../shared/PageTemplateQuery';

import { defaultDataPage5, ISection5Data, Section5Props } from './data';

const QueryPage5 = ({ data }: Section5Props) => {
  return <PageTemplateQuery<ISection5Data> data={data} fallbackData={defaultDataPage5} accent="rose" />;
};

export default QueryPage5;
