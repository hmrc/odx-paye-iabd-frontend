import React from 'react'
import HeaderUpdatedLogo from '../../../Icons/HeaderUpdatedLogo'
import HeaderStandardLogo from '../../../Icons/HeaderStandardLogo'

export interface GOVUKHeaderLogoProps {
  brandRefresh?: boolean
  href?: string
  linkClassName?: string
}

/*
 * Component: GOVUKHeaderLogo
 * Description: Renders the GOVUK logo as a svg image with link.
 *
 * Props:
 * - brandRefresh: If true then show updated new logo else show old standard.
 * - href: The URL GOVUK logo image link points to (default is '#').
 *
 * Usage: <GOVUKHeaderLogo href="https://www.gov.uk/"></GOVUKHeaderLogo>
 *
 * Returns: A React element representing the GOVUK logo.
 *
 */
export const GOVUKHeaderLogo: React.FC<GOVUKHeaderLogoProps> = (props) => {
  const { brandRefresh = false, href = '#', linkClassName } = props
  const activeLinkClassName = linkClassName ?? 'govuk-header__link govuk-header__link--homepage'

  return (
    <div className='govuk-header__logo'>
      <a href={href} className={activeLinkClassName}>
        {brandRefresh
          ? (
            <HeaderUpdatedLogo />
            )
          : (
            <HeaderStandardLogo />
            )}
      </a>
    </div>
  )
}

export default GOVUKHeaderLogo
