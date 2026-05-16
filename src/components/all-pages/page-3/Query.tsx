import PageTemplateQuery from '../shared/PageTemplateQuery';

import { defaultDataPage3, ISection3Data, Section3Props } from './data';

const QueryPage3 = ({ data }: Section3Props) => {
  return <PageTemplateQuery<ISection3Data> data={data} fallbackData={defaultDataPage3} accent="violet" />;
};

export default QueryPage3;
