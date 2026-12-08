import React from 'react'

export interface GOVUKHeaderServiceNameProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  onKeyDown?: () => void
}

/*
 * Component: GOVUKHeaderServiceName
 * Description: Renders the service name as a link within the GOVUKHeader.
 *
 * Props:
 * - children: The content to be displayed as the service name.
 * - href: The URL the service name link points to (default is '#').
 * - onClick: Optional click event handler for the link.
 * - onKeyDown: Optional keydown event handler for the link.
 *
 * Usage: <GOVUKHeaderServiceName href="/home" onClick={handleClick}>My Service</GOVUKHeaderServiceName>
 *
 * Returns: A React element representing the service name link.
 *
 */
export const GOVUKHeaderServiceName: React.FC<GOVUKHeaderServiceNameProps> = (props) => {
  const { children, href = '#', onClick, onKeyDown } = props

  return (
    <a href={href} className='govuk-header__link govuk-header__service-name' onClick={onClick} onKeyDown={onKeyDown}>
      {children}
    </a>
  )
}

export default GOVUKHeaderServiceName
