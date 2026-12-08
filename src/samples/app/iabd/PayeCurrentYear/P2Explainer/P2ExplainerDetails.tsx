import { useTranslation } from 'react-i18next';
import { Heading, SummaryList } from 'hmrc-gds-react-components';
import Button from '../../../../../components/BaseComponents/Button/Button';
import MainWrapperFull from '../../../../../components/BaseComponents/MainWrapper/MainWrapperFull';
import { formatDate, getHeadingContent } from '../../../../../components/helpers/utils';
import WhyExplainer from './WhyExplainer';
import WhatExplainer from './WhatExplainer';
import HowExplainer from './HowExplainer';
import { TimeLineEvent } from '../../../../../reuseables/Types/TimeLineEvents';
import type { ExplainerData } from './typings';
import { withPageTracking } from 'hmrc-odx-features-and-functions';
import { useNavigate } from 'react-router-dom';

interface P2ExplainerDetailsProps {
  redirectCurrentYearPage: () => void;
  redirectToViewTimelineDetailsPage: () => void;
  redirecLatestEventPage: (s: string) => void;
  timelineDetails: Partial<TimeLineEvent>;
  eventType: string;
  explainerData: ExplainerData | null;
}

function P2ExplainerDetails({ redirectToViewTimelineDetailsPage, timelineDetails, explainerData }: P2ExplainerDetailsProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <>
      <Button
        variant='backlink'
        onClick={e => {
          e.preventDefault();
          navigate(-1);
        }}
        key='ViewTimelineBacklink'
        attributes={{ type: 'link' }}
      />
      <MainWrapperFull title={getHeadingContent(timelineDetails?.Content, 'en')?.Description}>
        <div className='govuk-grid-row'>
          <div className='govuk-grid-column-two-thirds'>
            <Heading headingLevel={1} className='govuk-heading-l govuk-!-margin-bottom-2'>
              {t('WE_ARE_CHANGING_YOUR_TAX_CODE_FOR')} {timelineDetails.EmployerName}
            </Heading>

            <p className='govuk-hint'>{formatDate(timelineDetails.DisplayDate)}</p>

            <SummaryList.Root>
              <SummaryList.Row>
                <SummaryList.Term>{t('WHY_IT_CHANGED')}</SummaryList.Term>
                <SummaryList.Value>{<WhyExplainer items={explainerData?.WhyExplainer} />}</SummaryList.Value>
              </SummaryList.Row>

              <SummaryList.Row>
                <SummaryList.Term>{t('WHAT_THIS_MEANS_FOR_YOU')}</SummaryList.Term>
                <SummaryList.Value>{
                  <WhatExplainer
                    monthlyEarnings={explainerData?.MonthlyEarnings}
                    isActivePension={timelineDetails?.ActiveOccupationalPension}
                    redirectToViewTimelineDetailsPage={redirectToViewTimelineDetailsPage}
                    taxDetails={explainerData.TaxDetails}
                  />
                }
                </SummaryList.Value>
              </SummaryList.Row>

              {explainerData?.MonthlyEarnings !== undefined && explainerData.MonthlyEarnings !== 0 && (
                <SummaryList.Row>
                  <SummaryList.Term>{t('HOW_WE_WILL_COLLECT_IT')}</SummaryList.Term>
                  <SummaryList.Value>{
                    <HowExplainer
                      employerName={timelineDetails.EmployerName}
                      activeOccupationalPension={timelineDetails.ActiveOccupationalPension}
                      monthlyEarnings={explainerData?.MonthlyEarnings}
                      taxDetails={explainerData.TaxDetails}
                      redirectToViewTimelineDetailsPage={redirectToViewTimelineDetailsPage}
                    />
                  }
                  </SummaryList.Value>
                </SummaryList.Row>
              )}
            </SummaryList.Root>
            <Heading headingLevel={2} className='govuk-heading-m'>
              {t('WHAT_HAPPENS_NEXT')}
            </Heading>
            <p className='govuk-body'>{t('THIS_IS_FOR_INFO_ONLY_NOT_DO_ANYTHING_UNLESS_CHANGED')}</p>
          </div>
        </div>
      </MainWrapperFull>
    </>
  );
}

export default withPageTracking(P2ExplainerDetails);
