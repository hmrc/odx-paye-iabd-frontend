import { useTranslation } from 'react-i18next';
import { Heading, InsetText } from 'hmrc-gds-react-components';
import { formatDate } from '../../../../../../components/helpers/utils';
import SecondaryText from '../../../../../../reuseables/components/SecondaryText';
import ReactMarkdown from 'react-markdown';

interface P2TaxCodeChangeHeaderProps {
  heading?: string;
  displayDate?: string;
  budgetCodingApplicable?: boolean;
}

export default function P2TaxCodeChangeHeader({ heading, displayDate, budgetCodingApplicable }: P2TaxCodeChangeHeaderProps) {
  const { t } = useTranslation();

  return (
    <>
      <ReactMarkdown
        components={{
          h1: ({ children }) => (
            <Heading headingLevel={1} className='govuk-heading-l govuk-!-margin-bottom-2'>
              {children}
            </Heading>
          )
        }}
      >
        {heading}
      </ReactMarkdown>
      {budgetCodingApplicable && <InsetText>{t('YOUR_TAX_CODE_HAS_CHANGED_RECENT_BUDGET_ANNOUNCEMENT')}</InsetText>}
      {displayDate && <SecondaryText>{formatDate(displayDate)}</SecondaryText>}
    </>
  );
}
