import { GOVUKFooter, PageTemplate, VisuallyHidden } from 'hmrc-gds-react-components';
import { useTranslation } from 'react-i18next';
import PAYE_ROUTES from '../../../samples/AppSelector/payeRoutes';

export default function AppFooter() {
  const { t } = useTranslation();

  type LicenceDeclaration = {
    linkHref: string;
    textStart: string;
    linkText: string;
    textEnd: string;
  };

  type FooterLink = {
    linkHref: string;
    linkText: string;
    hrefLang?: string;
    lang?: string;
    newTabTextKey: string;
  };

  type FooterContentLinks = {
    links: FooterLink[];
  };

  const licenceDeclaration: LicenceDeclaration = {
    linkHref: 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/',
    textStart: t('FOOTER_LISCENSE_P1'),
    linkText: t('FOOTER_LISCENSE_LINK'),
    textEnd: t('FOOTER_LISCENSE_P2')
  };

  const footerContentLinks: FooterContentLinks = {
    links: [
      { linkHref: PAYE_ROUTES.COOKIES, linkText: t('COOKIES'), newTabTextKey: t('OPENS_IN_NEW_TAB') },
      { linkHref: PAYE_ROUTES.ACCESSIBILITY, linkText: t('ACCESSIBILITY'), newTabTextKey: t('OPENS_IN_NEW_TAB') },
      {
        linkHref: 'https://www.gov.uk/government/publications/data-protection-act-dpa-information-hm-revenue-and-customs-hold-about-you',
        linkText: t('PRIVACY'),
        newTabTextKey: t('OPENS_IN_NEW_TAB')
      },
      {
        linkHref: 'https://www.tax.service.gov.uk/help/terms-and-conditions',
        linkText: t('TERMS_CONDITIONS'),
        newTabTextKey: t('OPENS_IN_NEW_TAB')
      },
      { linkHref: 'https://www.gov.uk/help', linkText: t('HELP'), newTabTextKey: t('OPENS_IN_NEW_TAB') },
      {
        linkHref: 'https://www.gov.uk/government/organisations/hm-revenue-customs/contact',
        linkText: t('CONTACT'),
        newTabTextKey: t('OPENS_IN_NEW_TAB')
      },
      {
        linkHref: 'https://www.gov.uk/cymraeg',
        linkText: t('CYMRAEG'),
        lang: 'cy',
        hrefLang: 'cy',
        newTabTextKey: '(yn agor tab newydd)'
      }
    ]
  };

  return (
    <PageTemplate.Footer>
      <GOVUKFooter.Root>
        <GOVUKFooter.WidthContainer>
          <GOVUKFooter.Crown />

          <GOVUKFooter.Meta>
            <GOVUKFooter.MetaItem grow>
              <GOVUKFooter.InlineListHeading>{t('FOOTER_SUPPORT_LINKS')}</GOVUKFooter.InlineListHeading>

              <GOVUKFooter.InlineList>
                {footerContentLinks.links.map(({ linkHref, linkText, lang, hrefLang, newTabTextKey }) => (
                  <GOVUKFooter.ListItem key={linkHref} variant='inline'>
                    <GOVUKFooter.Link href={linkHref} opensInNewTab lang={lang} hrefLang={hrefLang}>
                      {linkText}
                      <VisuallyHidden>{newTabTextKey}</VisuallyHidden>
                    </GOVUKFooter.Link>
                  </GOVUKFooter.ListItem>
                ))}
              </GOVUKFooter.InlineList>
              <GOVUKFooter.LicenceLogo />
              <GOVUKFooter.LicenceDescription>
                {licenceDeclaration.textStart}{' '}
                <GOVUKFooter.LicenceLink href={licenceDeclaration.linkHref} opensInNewTab>
                  {licenceDeclaration.linkText}
                  <VisuallyHidden>{t('OPENS_IN_NEW_TAB')}</VisuallyHidden>
                </GOVUKFooter.LicenceLink>
                {licenceDeclaration.textEnd}
              </GOVUKFooter.LicenceDescription>
            </GOVUKFooter.MetaItem>

            <GOVUKFooter.MetaItem>
              <GOVUKFooter.CopyrightLink opensInNewTab>
                {t('COPYRIGHT')}
                <VisuallyHidden>{t('OPENS_IN_NEW_TAB')}</VisuallyHidden>
              </GOVUKFooter.CopyrightLink>
            </GOVUKFooter.MetaItem>
          </GOVUKFooter.Meta>
        </GOVUKFooter.WidthContainer>
      </GOVUKFooter.Root>
    </PageTemplate.Footer>
  );
}
