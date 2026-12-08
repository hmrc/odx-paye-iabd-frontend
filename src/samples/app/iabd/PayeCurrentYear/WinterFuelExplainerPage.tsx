import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../../../../components/BaseComponents/Button/Button';
import MainWrapperFull from '../../../../components/BaseComponents/MainWrapper/MainWrapperFull';
import setPageTitle from '../../../../components/helpers/setPageTitleHelpers';
import i18next from 'i18next';
import { formatCurrency, scrollToTop } from '../../../../components/helpers/utils';
import { withPageTracking } from 'hmrc-odx-features-and-functions';
import { useNavigate } from 'react-router-dom';
import { Heading, Link } from 'hmrc-gds-react-components';

interface WinterFuelPaymentProps {
  redirectToAllIABDLandingPage: (d: string) => void;
  incomeThresholdForWinterFuelPayment: number;
}

const WinterFuelExplainerPage = ({ incomeThresholdForWinterFuelPayment }: WinterFuelPaymentProps) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    setPageTitle();
    scrollToTop();
  }, [i18next.language]);

  return (
    <>
      <Button
        variant='backlink'
        onClick={e => {
          e.preventDefault();
          navigate(-1);
        }}
        key='UnderstandYourTaxCodeBacklink'
        attributes={{ type: 'link' }}
      />

      <MainWrapperFull title={`${t('WINTER_FUEL_PAYMENT_OR_PENSION_AGE_WINTER_HEATING_PAYMENT', { lng: 'en' })} `}>
        <div className='govuk-grid-row'>
          <div className='govuk-grid-column-two-thirds'>
            <Heading headingLevel={1} className='govuk-heading-l'>
              {t('WINTER_FUEL_PAYMENT_OR_PENSION_AGE_WINTER_HEATING_PAYMENT')}
            </Heading>

            <p className='govuk-body'>{t('THE_WINTER_FUEL_PAYMENT_IS_A_YEARLY_PAYMENT')}</p>

            <p className='govuk-body'>{t('IF_YOU_LIVE_IN_SCOTLAND')}</p>

            <p className='govuk-body'>{t('YOU_NORMALLY_DO_NOT_NEED_TO_APPLY')}</p>

            <p className='govuk-body'>{t('MOST_PEOPLE_GET_IT_AUTOMATICALLY')}</p>

            <p className='govuk-body'>
              <Link
                href='https://www.gov.uk/winter-fuel-payment'
                target='_blank'
                rel='noreferrer noopener'
                data-tracking-type='Outbound'
                data-tracking-target='https://www.gov.uk/winter-fuel-payment'
              >
                {`${t('FIND_OUT_MORE_WINTER_FUEL_PAYMENT_OVERVIEW')} ${t('OPENS_IN_NEW_TAB')}`}
              </Link>
            </p>

            <Heading headingLevel={2} className='govuk-heading-m'>
              {t('HOW_IT_COULD_AFFECT_YOUR_TAX')}
            </Heading>

            <p className='govuk-body'>{t('AFFECTS_TAX_CODE_NOT_INCOME')}</p>

            <p className='govuk-body'>{t('HOW_IT_AFFECTS_YOU')}</p>

            <Heading headingLevel={3} className='govuk-heading-s'>
              {t('IF_TOTAL_INCOME_IS_OR_LESS')} {formatCurrency(incomeThresholdForWinterFuelPayment, true)} {t('OR_Less')}
            </Heading>

            <p className='govuk-body'>{t('NO_EFFECT_ON_TAX_PAID')}</p>

            <Heading headingLevel={3} className='govuk-heading-s'>
              {t('IF_TOTAL_INCOME_IS_OVER')} {formatCurrency(incomeThresholdForWinterFuelPayment, true)}
            </Heading>

            <p className='govuk-body'>{t('PAY_BACK_PAYMENT')}</p>

            <p className='govuk-body'>{t('NO_NEED_TO_CONTACT')}</p>

            <Heading headingLevel={3} className='govuk-heading-s'>
              {t('IF_SELF_ASSESSMENT')}
            </Heading>

            <p className='govuk-body'>{t('PAYE_SOURCE_NOTE')}</p>

            <p className='govuk-body'>{t('RECOVER_THROUGH_SELF_ASSESSMENT')}</p>

            <Heading headingLevel={3} className='govuk-heading-s'>
              {t('IF_YOU_LIVE_IN_SCOTLAND_REPEAT')}
            </Heading>

            <p className='govuk-body'>{t('SAME_TAX_RULES_APPLY')}</p>
          </div>
        </div>
      </MainWrapperFull>
    </>
  );
};

export default withPageTracking(WinterFuelExplainerPage);
