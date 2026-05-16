import PageTemplateQuery from '../shared/PageTemplateQuery';

import { defaultDataPage4, ISection4Data, Section4Props } from './data';

const QueryPage4 = ({ data }: Section4Props) => {
  return <PageTemplateQuery<ISection4Data> data={data} fallbackData={defaultDataPage4} accent="amber" />;
};

export default QueryPage4;
