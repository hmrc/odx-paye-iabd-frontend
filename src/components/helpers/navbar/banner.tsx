import { useTranslation } from 'react-i18next';
import useHMRCExternalLinks from '../../helpers/hooks/HMRCExternalLinks';
import { Link, PhaseBanner } from 'hmrc-gds-react-components';

const BetaBanner = ({ title }) => {
  const { referrerURL, hmrcURL } = useHMRCExternalLinks();
  const { t } = useTranslation();
  const requestURI = `contact/beta-feedback?service=IABD&referrerUrl=${referrerURL}`;

  return (
    <>
      <PhaseBanner.Root>
        <PhaseBanner.Tag>{t('BETA')}</PhaseBanner.Tag>
        <PhaseBanner.Text>
          {t('THIS_IS_A_NEW_SERVICE')}
          <Link
            opensInNewTab
            href={`${hmrcURL}${requestURI}`}
            target='_blank'
            rel='noreferrer noopener'
            data-tracking-type='Outbound'
            data-tracking-target={`Feedback <${title}> </${requestURI}>`}
          >
            {t('GIVE_YOUR_FEEDBACK')}
          </Link>
          .
        </PhaseBanner.Text>
      </PhaseBanner.Root>

      <div className='govuk-!-padding-bottom-6'></div>
    </>
  );
};

export default BetaBanner;
