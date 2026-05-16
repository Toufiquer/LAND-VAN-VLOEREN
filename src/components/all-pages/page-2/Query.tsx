import PageTemplateQuery from '../shared/PageTemplateQuery';

import { defaultDataPage2, ISection2Data, Section2Props } from './data';

const QueryPage2 = ({ data }: Section2Props) => {
  return <PageTemplateQuery<ISection2Data> data={data} fallbackData={defaultDataPage2} accent="sky" />;
};

export default QueryPage2;
