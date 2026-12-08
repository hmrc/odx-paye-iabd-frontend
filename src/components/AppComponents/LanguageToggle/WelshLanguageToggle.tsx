import React, { FC, useState } from 'react'
import { WelshLanguageToggleProps } from './WelshLanguageToggle.types'

const WelshLanguageToggle: FC<WelshLanguageToggleProps> = (props: WelshLanguageToggleProps) => {
  const {
    en,
    cy,
    currentLanguage,
    englishLabel = 'English',
    welshLabel = 'Cymraeg',
    inServiceNavigation
  } = props

  const englishAnnouncement = 'Language changed to English'
  const welshAnnouncement = 'Iaith wedi newid i Gymraeg'

  const cssClassPrefix = !inServiceNavigation ? 'hmrc-language' : 'hmrc-service-navigation-language'

  const [announcementText, setAnnouncementText] = useState('')

  interface LinkContentProps {
    active: boolean
    label: string
    explainer: string
    languageCode: string
    onClickHandler?: React.MouseEventHandler<HTMLAnchorElement>
    href: string
    announcementMessage: string
  }

  const LinkContent: FC<LinkContentProps> = ({ active, label, explainer, languageCode, onClickHandler, href, announcementMessage }) => {
    if (active) {
      return (
        <span aria-current='true'>{label}</span>
      )
    }

    const labelNode = inServiceNavigation ? label : <span aria-hidden='true'>{label}</span>
    const explainerText = inServiceNavigation ? ` – ${explainer}` : explainer
    const explainerNode = <span className='govuk-visually-hidden'>{explainerText}</span>

    const content = inServiceNavigation
      ? <>{labelNode}{explainerNode}</>
      : <>{explainerNode}{labelNode}</>

    const handleClick: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
      setAnnouncementText(announcementMessage)
      if (onClickHandler != null) {
        onClickHandler(event)
      }
    }

    return (
      <a href={href} onClick={handleClick} hrefLang={languageCode} lang={languageCode} rel='alternate' className={inServiceNavigation ? 'govuk-link govuk-service-navigation__link' : 'govuk-link'}>
        {content}
      </a>
    )
  }

  return (
    <nav
      className={`${cssClassPrefix}-select`}
      aria-label={currentLanguage === 'welsh' ? 'Switcher iaith' : 'Language switcher'}
    >
      <span role='status' aria-live='polite' className='govuk-visually-hidden'>
        {announcementText}
      </span>

      <ul className={`${cssClassPrefix}-select__list`}>
        <li className={`${cssClassPrefix}-select__list-item`}>
          <LinkContent
            active={currentLanguage === 'english'}
            label={englishLabel}
            explainer='Change the language to English'
            languageCode='en'
            onClickHandler={en.handleOnClick}
            href={en.href ?? '#'}
            announcementMessage={englishAnnouncement}
          />
        </li>

        <li className={`${cssClassPrefix}-select__list-item`}>
          <LinkContent
            active={currentLanguage === 'welsh'}
            label={welshLabel}
            explainer='Newid yr iaith ir Gymraeg'
            languageCode='cy'
            onClickHandler={cy.handleOnClick}
            href={cy.href ?? '#'}
            announcementMessage={welshAnnouncement}
          />
        </li>
      </ul>
    </nav>
  )
}

export { WelshLanguageToggle }
