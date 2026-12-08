import React, { FC } from 'react';
import { GovUkLogo, ServiceName, HeaderProps } from './GOVUKHeader.types';
import GOVUKHeaderLogo from './components/GOVUKHeaderLogo';
import GOVUKHeaderServiceName from './components/GOVUKHeaderServiceName';
import GOVUKHeaderContainer from './components/GOVUKHeaderContainer';
import './GOVUKHeaderStyles.scss';

const GOVUKHeader: FC<HeaderProps> = props => {
  const { govUkLogo, serviceName, rightSlot, className } = props;

  const govUkLogoObject: GovUkLogo = {
    brandRefresh: govUkLogo?.brandRefresh ?? true,
    href: govUkLogo?.href ?? 'https://www.gov.uk/',
    linkClassName: govUkLogo?.linkClassName
  };

  const serviceNameObject: ServiceName | undefined =
    typeof serviceName === 'string'
      ? {
          label: serviceName,
          href: '#'
        }
      : serviceName;

  return (
    <GOVUKHeaderContainer className={className}>
      <GOVUKHeaderLogo {...govUkLogoObject} />
      {serviceNameObject != null && <GOVUKHeaderServiceName {...serviceNameObject}>{serviceNameObject.label}</GOVUKHeaderServiceName>}
      {(rightSlot !== undefined || rightSlot !== null) && rightSlot}
    </GOVUKHeaderContainer>
  );
};

export default GOVUKHeader;
