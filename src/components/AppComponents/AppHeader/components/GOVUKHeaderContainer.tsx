import React from 'react'
import { classBuilder } from '../../../helpers/ClassBuilder'
export interface GOVUKHeaderContainerProps {
  children: React.ReactNode[]
  className?: string
}

/*
 * Component: GOVUKHeaderContainer
 * Description: A simple container that will hold all the subcomponents of the GOVUKHeader inside a <header> tag.
 *
 * Props:
 * - children: The subcomponents of the GOVUKHeader.
 * - className: Additional CSS classes to be appended to the <header> element, for example: hmrc-header hmrc-header--with-additional-navigation.
 *
 * Usage: <GOVUKHeaderContainer className='hmrc-header hmrc-header--with-additional-navigation'>{ //.. All child components }</GOVUKHeaderContainer>
 *
 * Returns: A React element representing GOVUK header.
 *
 */
export const GOVUKHeaderContainer: React.FC<GOVUKHeaderContainerProps> = ({ children, className }) => {
  const headerClasses = classBuilder(['govuk-header', className])

  return (
    <header className={headerClasses}>
      <div className='govuk-header__container govuk-width-container'>
        {children}
      </div>
    </header>
  )
}

export default GOVUKHeaderContainer
