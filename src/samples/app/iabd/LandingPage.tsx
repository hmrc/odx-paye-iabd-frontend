import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import MainWrapperFull from '../../../components/BaseComponents/MainWrapper/MainWrapperFull';
import { fetchAnnualCoding, formatDate, fetchPAYELanding } from '../../../components/helpers/utils';
import { withPageTracking } from 'hmrc-odx-features-and-functions';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { IabdOutletContext } from '../../AppSelector/type/routeTypes';
import DelayedErrorMessage from './ErrorPage/delayedErrorMessage';
import { Heading, Link } from 'hmrc-gds-react-components';
import PAYE_ROUTES from '../../AppSelector/payeRoutes';
import useCustomNavigate from '../../../components/helpers/hooks/useCustomNavigate';

interface LandingPageProps {
  redirectCurrentYearPage: any;
  handleLinkClick: any;
  userFullName?: string;
}

const LandingPage = (props: LandingPageProps) => {
  const navigate = useNavigate();
  const { redirectCurrentYearPage, handleLinkClick, userFullName } = props;
  const goTo = useCustomNavigate();
  const { t } = useTranslation();
  const { setCustomerDetails, customerDetails, setAccessGroup, accessGroup, setAnnualCodingData, annualCodingData, setTaxYearStartDate } =
    useOutletContext<IabdOutletContext>();
  const isAnnualCodingAvailable: boolean = annualCodingData?.Customer?.TaxSummaryList?.[0]?.AnnualCodingAvailable?.toLowerCase() === 'yes';
  const annualCodingTemplateValue = annualCodingData?.Customer?.TaxSummaryList?.[0]?.pyTemplateDataField || '';
  const taxYearStartDateAnnualCoding: string = formatDate(annualCodingData?.Customer?.TaxSummaryList?.[0]?.TaxYearStartDate);
  const taxYearEndDateAnnualCoding: string = formatDate(annualCodingData?.Customer?.TaxSummaryList?.[0]?.TaxYearEndDate);
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, path: string) => {
    e.preventDefault();
    handleLinkClick(path);
  };

  const loadP2AnnualCodingData = async () => {
    try {
      const res = await PCore.getDataPageUtils().getDataAsync('D_P2AnnualCoding', 'root');
      const errorMsg = res?.data?.[0].pyErrors?.pyMessages?.[0]?.pyErrorMessage;
      const taxSummaryList = res?.data?.[0]?.Customer?.TaxSummaryList?.[0];

      const isCompareYourIncomeTaxDetailsScenario = taxSummaryList?.pyTemplateDataField === 'CHECKYOURTAXCODE';
      if (isCompareYourIncomeTaxDetailsScenario) {
        goTo(PAYE_ROUTES.RESTRICTED_REDIRECTION.COMPARE_YOUR_INCOME_TAX_DETAILS, { redirect: true });
        return;
      }

      const timeline = taxSummaryList?.TimeLineView;
      navigate(PAYE_ROUTES.RESTRICTED_REDIRECTION.P2_ANNUAL_CODING, { state: { timeline, error: errorMsg } });
    } catch (error) {
      console.error('Error fetching annual code data:', error);
    }
  };

  const handleAnnualCodingClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, templateValue: string) => {
    e.preventDefault();
    if (templateValue === 'CHECKYOURTAXCODE') {
      goTo(PAYE_ROUTES.RESTRICTED_REDIRECTION.COMPARE_YOUR_INCOME_TAX_DETAILS, { redirect: true });
    } else if (templateValue === 'P2ANNUALCODING') {
      loadP2AnnualCodingData();
    }
  };

  async function fetchPAYELandingData() {
    try {
      const data = await fetchPAYELanding();
      if (data?.Customer) {
        setCustomerDetails(data?.Customer);
      }
      setAccessGroup(data?.pyAccessGroup);
    } catch (error) {
      console.log(error);
    }
  }

  async function fetchAnnualCodingData() {
    try {
      const data = await fetchAnnualCoding();

      setTaxYearStartDate(data?.Customer?.TaxSummaryList?.[0]?.TaxYearStartDate);
      setAnnualCodingData(data);
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (!customerDetails) fetchPAYELandingData();
    if (!annualCodingData) fetchAnnualCodingData();
  }, []);

  if (accessGroup === 'PAYE_Dev:UnauthCitizen' || accessGroup === 'PAYE:UnauthCitizen') {
    return <DelayedErrorMessage accessGroupMsg showInstantly />;
  }

  return (
    <MainWrapperFull title={t('PAY_AS_YOU_EARN', { lng: 'en' })}>
      <div className='govuk-grid-row'>
        <div className='govuk-grid-column-two-thirds'>
          <span className='govuk-caption-xl '>{userFullName}</span>
          <h1 className='govuk-heading-xl govuk-!-margin-bottom-0'>{t('PAY_AS_YOU_EARN')}</h1>
          <div className='govuk-inset-text govuk-!-margin-top-2 govuk-!-margin-bottom-6'>
            <a
              className='govuk-link'
              href='#'
              data-tracking-type='Outbound'
              data-tracking-target='/save-your-national-insurance-number'
              onClick={e => handleNavClick(e, '/save-your-national-insurance-number')}
              rel='noopener norefferer noreferrer'
            >
              {t('VIEW_AND_SAVE_YOUR_NATIONAL_INSURANCE_NUMBER')}
            </a>
          </div>
          <h2 className='govuk-heading-m govuk-!-margin-top-4 govuk-!-margin-bottom-1'>{t('PAYE_SERVICES')}</h2>
          <ul className='hmrc-card__container'>
            <li className='hmrc-card'>
              <h3 className='hmrc-card__heading'>
                <a
                  href='#'
                  onClick={e => {
                    e.preventDefault();
                    redirectCurrentYearPage();
                  }}
                  className='govuk-link'
                >
                  {t('CHECK_CURRENT_TAX_YEAR')}
                  <span className='hmrc-card__chevron' aria-hidden='true'></span>
                </a>
              </h3>
            </li>
            <li className='hmrc-card'>
              <h3 className='hmrc-card__heading'>
                <a
                  href='#'
                  data-tracking-type='Outbound'
                  data-tracking-target='/check-income-tax/income-tax-history'
                  onClick={e => handleNavClick(e, '/check-income-tax/income-tax-history')}
                  className='govuk-link'
                >
                  {t('VIEW_EMPLOYMENT_PENSION_INCOME_TAX_HISTORY')}
                  <span className='hmrc-card__chevron' aria-hidden='true'></span>
                </a>
              </h3>
            </li>
            {isAnnualCodingAvailable && (
              <li className='hmrc-card'>
                <Heading headingLevel={3} className='hmrc-card__heading'>
                  <Link href='#' onClick={e => handleAnnualCodingClick(e, annualCodingTemplateValue)}>
                    {`${t('CHECK_NEXT_TAX_YEAR')} ${taxYearStartDateAnnualCoding} ${t('TO')} ${taxYearEndDateAnnualCoding}`}
                    <span className='hmrc-card__chevron' aria-hidden='true'></span>
                  </Link>
                </Heading>
              </li>
            )}
          </ul>
        </div>
      </div>
    </MainWrapperFull>
  );
};

export default withPageTracking(LandingPage);
