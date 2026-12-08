import React from 'react';
import { useTranslation } from 'react-i18next';
import MainWrapperFull from '../../../../components/BaseComponents/MainWrapper/MainWrapperFull';
import { withPageTracking } from 'hmrc-odx-features-and-functions';
import { formatDate } from '../../../../components/helpers/utils';
import Button from '../../../../components/BaseComponents/Button/Button';
import { useNavigate } from 'react-router-dom';
import { Heading } from 'hmrc-gds-react-components';
import TesLink from '../../../../components/AppComponents/TESLink';

interface CompareYourIncomeTaxDetailsProps {
  taxYearStartDate: string;
}

const CompareYourIncomeTaxDetails = (props: CompareYourIncomeTaxDetailsProps) => {
  const { t } = useTranslation();
  const { taxYearStartDate } = props;
  const navigate = useNavigate();
  const checkYourIncomeTaxComparisonLink = '/check-income-tax/income-tax-comparison';

  return (
    <>
      <Button
        variant='backlink'
        onClick={e => {
          e.preventDefault();
          navigate(-1);
        }}
        key='CompareYourIncomeTaxDetailsBacklink'
        attributes={{ type: 'link' }}
      />
      <MainWrapperFull title={t('TELL_US_ABOUT_A_MISSING_EMPLOYMENT', { lng: 'en' })}>
        <div className='govuk-grid-row'>
          <div className='govuk-grid-column-two-thirds'>
            <Heading headingLevel={1} className='govuk-heading-xl'>
              {t('COMPARE_YOUR_INCOME_TAX_DETAILS')}
            </Heading>
            <p className='govuk-body'>{`${t('YOU_CAN_NOW_SEE_HOW_MUCH_TAX_YOU_WILL_PAY_FROM')} ${formatDate(taxYearStartDate)} ${t('AND_COMPARE_IT_WITH_WHAT_YOU_PAY_THIS_YEAR')}`}</p>
            <p className='govuk-body'>{t('KEEPING_YOUR_PAY_AND_PENSION_DETAILS_UP_TO_DATE')}</p>
            <Heading headingLevel={2} className='govuk-heading-m govuk-!-padding-top-2'>
              {t('CHECK_THE_FIGURES_WE_HOLD_FOR_YOU')}
            </Heading>
            <p className='govuk-body'>{t('YOU_SHOULD')}</p>
            <ul className='govuk-list govuk-list--bullet'>
              <li>{t('CHECK_THE_FIGURES_LOOK_RIGHT')}</li>
              <li>{t('UPDATE_YOUR_ESTIMATED_INCOME_IF_IT_HAS_CHANGED')}</li>
              <li>{t('TELL_US_ABOUT_CHANGES_TO_COMPANY_BENEFITS')}</li>
            </ul>
            <p className='govuk-body'>
              <TesLink
                label={t('CHECK_YOUR_INCOME_TAX_COMPARISON')}
                destination={checkYourIncomeTaxComparisonLink}
                trackingTarget={'Check your Income tax comparison </check-income-tax/income-tax-comparison>'}
              />
            </p>
          </div>
        </div>
      </MainWrapperFull>
    </>
  );
};

export default withPageTracking(CompareYourIncomeTaxDetails);
