import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Button from '../../../../../components/BaseComponents/Button/Button';
import MainWrapperFull from '../../../../../components/BaseComponents/MainWrapper/MainWrapperFull';
import setPageTitle from '../../../../../components/helpers/setPageTitleHelpers';
import i18next from 'i18next';
import { formatCurrency, scrollToTop } from '../../../../../components/helpers/utils';
import { withPageTracking } from 'hmrc-odx-features-and-functions';
import { Heading, Link } from 'hmrc-gds-react-components';
import { useNavigate } from 'react-router-dom';

interface TaxCodeExplainerWFPProps {
  taxCodeSourceAmount: string;
  redirectToUnderstandYourTaxPage: () => void;
  redirectToViewTimelineDetailsPage: () => void;
  comingFromPage: string;
}

const TaxCodeExplainerWFP = ({ taxCodeSourceAmount: sourceAmount }: TaxCodeExplainerWFPProps) => {
  const navigate = useNavigate();

  const { t } = useTranslation();

  useEffect(() => {
    setPageTitle();
    scrollToTop();
  }, [i18next.language]);

  const renderWinterFuelPaymentBody = () => {
    return (
      <>
        <p className='govuk-body'>
          {t('YOU_AUTOMATICALLY_RECEIVED')} {formatCurrency(sourceAmount)} {t('PAYMENT_TO_HELP_WHC')}
        </p>
        <p className='govuk-body'>{t('THIS_IS_WFP_BRITAIN_PENSION_SCOTLAND')}</p>
        <p className='govuk-body'>{t('IT_PAID_BY_DWP')}</p>
        <p className='govuk-body'>{t('INCOME_ABOVE_WINTER_FUEL_PAYMENT_CHARGE_THRESHOLD')}</p>
        <p className='govuk-body'>
          <Link
            target='_blank'
            rel='noreferrer noopener'
            data-tracking-type='Outbound'
            data-tracking-target='https://www.gov.uk/winter-fuel-payment/if-your-income-is-over-35000'
            href='https://www.gov.uk/winter-fuel-payment/if-your-income-is-over-35000'
          >
            {`${t('FIND_OUT_MORE_WINTER_FUEL_PAYMENT_THRESHOLD')} ${t('OPENS_IN_NEW_TAB')}`}
          </Link>
        </p>
        <Heading headingLevel={2} className='govuk-heading-m'>
          {t('HOW_WE_COLLECT_PAYMENT')}
        </Heading>
        <p className='govuk-body'>{`${t('TO_COLLECT_OWE_ADJUSTED_YOUR_TAX_CODE')}`}</p>
        <p className='govuk-body'>{t('THIS_MEANS_YOU_WILL_PAY_MORE_TAX')}</p>
        <p className='govuk-body'>{t('YOU_DONT_CONTACT_SEPARATE_PAYEMENT')}</p>
        <Heading headingLevel={2} className='govuk-heading-m'>
          {t('WHY_TAX_CODE_ADJUSTMENT_IS_LARGER_THAN_AMOUNT_OWED')}
        </Heading>
        <p className='govuk-body'>{t('WE_ADJUSTED_ALLOWANCES_BY_LARGER_AMOUNT')}</p>
        <Heading headingLevel={2} className='govuk-heading-m'>
          {t('EXAMPLE_WFP_TAX_CODE')}
        </Heading>
        <p className='govuk-body'>{t('IF_SOMENONE_GET_WFP_PA_WHP')}</p>
        <p className='govuk-body'>{t('TO_COLLECT_TAX_RATE')}</p>
        <ul className='govuk-list govuk-list--bullet'>
          <li>{t('WE_REDUCE_THEIR_TA')}</li>
          <li>{t('THIS_MEANS_THEIR_INCOME_IS_TAXED')}</li>
          <li>{t('TWENTY_PERCENT_OF_ONE_THOUSAND_IS_TWO_HUNDRED')}</li>
        </ul>
        <Heading headingLevel={2} className='govuk-heading-m'>
          {t('IF_YOUR_INCOME_CHANGES')}
        </Heading>
        <p className='govuk-body'>{t('INCOME_BELOW_WINTER_FUEL_PAYMENT_CHARGE_THRESHOLD')}</p>
        <p className='govuk-body'>{t('YOU_DO_NOT_NEED_TO_CONTACT_US')}</p>
        <Heading headingLevel={2} className='govuk-heading-m'>
          {t('MORE_INFORMATION')}
        </Heading>
        <p className='govuk-body'>
          <Link
            target='_blank'
            rel='noreferrer noopener'
            data-tracking-type='Outbound'
            data-tracking-target='https://www.gov.uk/winter-fuel-payment'
            href='https://www.gov.uk/winter-fuel-payment'
          >
            {`${t('FIND_OUT_MORE_WINTER_FUEL_PAYMENT_OVERVIEW')} ${t('OPENS_IN_NEW_TAB')}`}
          </Link>
        </p>
      </>
    );
  };

  return (
    <>
      <Button
        variant='backlink'
        onClick={e => {
          e.preventDefault();
          navigate(-1);
        }}
        key='TaxCodeExplainerWFPBackLink'
        attributes={{ type: 'link' }}
      />
      <MainWrapperFull title={t('WINTER_FUEL_PAYMENT_CHARGE_HEADING', { lang: 'en' })}>
        <div className='govuk-grid-row'>
          <div className='govuk-grid-column-two-thirds'>
            <h1 className='govuk-heading-l'>{t('WINTER_FUEL_PAYMENT_CHARGE_HEADING')}</h1>

            {renderWinterFuelPaymentBody()}
          </div>
        </div>
      </MainWrapperFull>
    </>
  );
};

export default withPageTracking(TaxCodeExplainerWFP);
