import { useTranslation } from 'react-i18next';

import { focusOnElement } from '../../helpers/utils';
import GOVUKHeader from './GOVUKHeader';
import { PageTemplate } from 'hmrc-gds-react-components';

export default function AppHeader() {
  const { t } = useTranslation();

  return (
    <>
     <PageTemplate.SkipLink  href='#'
        onClick={e => focusOnElement(e, '#main-content')}>
        {t('SKIP_TO_MAIN')}
      </PageTemplate.SkipLink>

      <GOVUKHeader
        govUkLogo={{ brandRefresh: true }}
        serviceName={{
          label: t('PAYE_SERVICE'),
          href: ''
        }}
      />
    </>
  );
}
