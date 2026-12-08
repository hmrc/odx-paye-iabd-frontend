import React, { MouseEventHandler, useEffect } from 'react';
import { useLocation, useNavigate, useOutletContext } from 'react-router-dom';
import { IabdOutletContext } from '../../../AppSelector/type/routeTypes';
import PAYE_ROUTES from '../../../AppSelector/payeRoutes';
import Button from '../../../../components/BaseComponents/Button/Button';
import { StartButton as GDSStartButton } from 'hmrc-gds-react-components';
import { useTranslation } from 'react-i18next';
import setPageTitle from '../../../../components/helpers/setPageTitleHelpers';
import MainWrapperFull from '../../../../components/BaseComponents/MainWrapper/MainWrapperFull';
import EmploymentTaxData from './PegaJourneyCommon/EmploymentTaxData/EmploymentTaxData';
import { withPageTracking } from 'hmrc-odx-features-and-functions';
import { filterList, getCurrentLang, scrollToTop } from '../../../../components/helpers/utils';

const UpdateEmpStartPage: React.FC<{
  onStart: MouseEventHandler<HTMLAnchorElement>;
  EmploymentPeriod?: number;
}> = ({ EmploymentPeriod }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation();
  const { employmentTaxData, setEmploymentTaxData } = useOutletContext<IabdOutletContext>();
  const { fetchEmploymentTaxData } = EmploymentTaxData(setEmploymentTaxData);

  const getStartingFields = () => {
    const startingFields = {
      NotificationLanguage: getCurrentLang()
    };
    if (employmentTaxData) {
      const emp = employmentTaxData?.Customer?.TaxSummaryList?.[0];

      if (emp?.CurrentEmploymentList) {
        startingFields['CurrentEmploymentList'] = filterList(emp.CurrentEmploymentList);
      }
    }
    return startingFields;
  };

  const handleStart = e => {
    e.preventDefault();

    navigate(PAYE_ROUTES.START_EMP_UPDATE, {
      state: {
        caseType: 'HMRC-PAYE-Work-IABD-UpdateEmpLeavingDate',
        redirectPath: PAYE_ROUTES.ALLOWED_REDIRECTION.UPDATE_EMPLOYMENT,
        startingFields: getStartingFields()
      }
    });
  };

  useEffect(() => {
    setPageTitle();
    scrollToTop();
    if (!employmentTaxData && PAYE_ROUTES.ALLOWED_REDIRECTION.UPDATE_EMPLOYMENT === location.pathname) {
      fetchEmploymentTaxData();
    }
  }, []);

  return (
    <>
      <Button
        variant='backlink'
        onClick={e => {
          e.preventDefault();
          navigate(PAYE_ROUTES.ALLOWED_REDIRECTION.SUMMARY);
        }}
        key='StartPageBacklink'
        attributes={{ type: 'link' }}
      />
      <MainWrapperFull title={t('TELL_US_IF_AN_EMPLOYMENT_HAS_ENDED', { lng: 'en' })}>
        <div className='govuk-grid-row'>
          <div className='govuk-grid-column-two-thirds'>
            <h1 className='govuk-heading-l'>{t('TELL_US_IF_AN_EMPLOYMENT_HAS_ENDED')}</h1>
            <p className='govuk-body'>
              {t('USE_THIS_SERVICE_TO_TELL_US_ABOUT_A_JOB')}, {t('IF_YOUR_INCOME_TAX_SUMMARY_IS_NOT_SHOWING')}.
            </p>
            <h2 className='govuk-heading-m'>{t('BEFORE_YOU_START')}</h2>

            <p className='govuk-body'>
              {t('YOU_WILL_NEED_P45_PART_1A_FROM_YOUR_EMPLOYMENT')}. {t('YOUR_EMPLOYER_SHOULD_HAVE_SENT_THIS_TO_YOU')}.
            </p>
            <p className='govuk-body'>{`${t('YOU_CAN_ONLY_USE_IF_ATLEAST')} ${EmploymentPeriod} ${t('DAYS_SINCE_EMPLOYMENT_END')}`}</p>
            <p className='govuk-body'>
              {t('IF_YOU_DO_NOT_KNOW_WHAT_A_P45')}
              <a className='govuk-link' href='https://www.gov.uk/paye-forms-p45-p60-p11d' target='_blank' rel='noopener norefferer'>
                {t('READ_THE_WORKERS_GUIDE_TO_P45')} {t('OPENS_IN_NEW_TAB')}
              </a>
              .
            </p>
            <p className='govuk-body'>{t('FROM_PART_1A_YOU_WILL_NEED_TO_PROVIDE_SOME')}:</p>
            <ul className='govuk-list govuk-list--bullet govuk-!-margin-bottom-6'>
              <li>{t('THE_DATE_YOU_LEFT')}</li>
              <li>{t('THE_LEAVING_TAX_CODE')}</li>
              <li>{t('THE_WEEK_OR_MONTH_NUMBER')}</li>
              <li>{t('THE_TOTAL_PAY_AND_TAX')}</li>
            </ul>
            <GDSStartButton href='#' onClick={handleStart} text={t('START_NOW')} />
          </div>
        </div>
      </MainWrapperFull>
    </>
  );
};

export default withPageTracking(UpdateEmpStartPage);
