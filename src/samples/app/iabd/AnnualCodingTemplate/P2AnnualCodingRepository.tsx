import { useTranslation } from 'react-i18next';
import MainWrapperFull from '../../../../components/BaseComponents/MainWrapper/MainWrapperFull';
import { withPageTracking } from 'hmrc-odx-features-and-functions';
import { useLocation, useNavigate } from 'react-router-dom';
import { formatDate } from '../../../../components/helpers/utils';
import Button from '../../../../components/BaseComponents/Button/Button';
import PAYE_ROUTES from '../../../AppSelector/payeRoutes';
import { Card, CardContainer, Link, Heading } from 'hmrc-gds-react-components';
import { getDescription } from '../PayeCurrentYear/P2TaxCodeChange/P2Helpers/explainerUtil';
import { P2TimelineItem } from './type/p2AnnualCodingTypes';
import ErrorMessage from '../ErrorPage/errorMessage';
import useCustomNavigate from '../../../../components/helpers/hooks/useCustomNavigate';
import SecondaryText from '../../../../reuseables/components/SecondaryText';

interface P2AnnualCodingProps {
  currentTaxYear?: number;
  nextTaxYear?: number;
}

const P2AnnualCodingRepository = (props: P2AnnualCodingProps) => {
  const { currentTaxYear, nextTaxYear } = props;
  const { t } = useTranslation();
  const goTo = useCustomNavigate();
  const navigate = useNavigate();
  const location = useLocation();

  const { timeline, error } = location.state;

  const handleTaxCodeChangeClick = (e: React.MouseEvent<HTMLAnchorElement>, item: P2TimelineItem) => {
    e.preventDefault();
    navigate(PAYE_ROUTES.RESTRICTED_REDIRECTION.P2_NEXT_YEAR_TAX_CODE_CHANGE_EXPLAINER, {
      state: { timelineDetails: item }
    });
  };

  const handleCYAnnualCodingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    goTo(PAYE_ROUTES.RESTRICTED_REDIRECTION.COMPARE_YOUR_INCOME_TAX_DETAILS, { redirect: true });
  };

  if (error?.length > 0) return <ErrorMessage />;

  return (
    <>
      <Button
        variant='backlink'
        onClick={e => {
          e.preventDefault();
          navigate(-1);
        }}
        key='P2AnnualCodingBacklink'
        attributes={{ type: 'link' }}
      />
      <MainWrapperFull title={t('YOUR_INCOME_TAX_DETAILS',{currentTaxYear: currentTaxYear + 1, nextTaxYear: nextTaxYear + 1,lng: 'en'})}>
        <div className='govuk-grid-row'>
          <div className='govuk-grid-column-two-thirds'>
            <>
              <Heading headingLevel={1} className='govuk-heading-l'>
                {t('YOUR_INCOME_TAX_DETAILS',{currentTaxYear: currentTaxYear + 1, nextTaxYear: nextTaxYear + 1})}
              </Heading>
              <Heading headingLevel={2} className='govuk-heading-m'>
                {`${t('HOW_YOUR_TAX')} ${timeline?.length > 1 ? `${t('CODES')}` : `${t('CODE')}`} ${t('WILL_CHANGE')}`}
              </Heading>
              <CardContainer>
                {timeline?.map((item, index) => (
                  <Card key={`${item?.DisplayDate ?? index}-${index}`}>
                    <Card.Header headingLevel={3}>
                      <Link href='#' onClick={e => handleTaxCodeChangeClick(e, item)}>
                        {getDescription(item?.Content)}
                        <span className='hmrc-card__chevron' aria-hidden='true' />
                      </Link>
                    </Card.Header>
                    <Card.Body>
                      <SecondaryText>{formatDate(item?.DisplayDate)}</SecondaryText>
                    </Card.Body>
                  </Card>
                ))}
              </CardContainer>
              <Heading headingLevel={2} className='govuk-heading-m govuk-!-margin-top-4 govuk-!-margin-bottom-1'>
                {t('PAYE_SERVICES')}
              </Heading>
              <CardContainer>
                <Card>
                  <Card.Header headingLevel={3}>
                    <Link href='#' onClick={handleCYAnnualCodingClick} className='hmrc-card__link'>
                      {t('COMPARE_INCOME_TAX_DETAILS')}
                      <span className='hmrc-card__chevron' aria-hidden='true' />
                    </Link>
                  </Card.Header>
                </Card>
              </CardContainer>
            </>
          </div>
        </div>
      </MainWrapperFull>
    </>
  );
};

export default withPageTracking(P2AnnualCodingRepository);
