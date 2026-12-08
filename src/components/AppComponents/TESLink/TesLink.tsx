import React from 'react';
import { Link } from 'hmrc-gds-react-components';
import { appendLangParam } from '../../helpers/utils';

type TesLinkProps = {
  label: string;
  destination: string;
  trackingTarget: string;
};

const TesLink = ({ label, destination, trackingTarget }: TesLinkProps) => {
  // Todo:Removing all instances of handleLinkClick and use this function
  // Fetches the MDTP tokenised redirect URL for the supplied destination path.
  const resolveMdtpRedirectUrl = async (link: string) => {
    try {
      const response = await PCore.getDataPageUtils().getPageDataAsync('D_PAYERedirectURL', 'root', {
        ContinueURL: link
      });
      const redirectUrl = response?.pyURLContent;
      if (!redirectUrl) {
        return;
      }
      window.location.assign(appendLangParam(redirectUrl));
    } catch (error) {
      console.error('Failed to navigate to MDTP page', error);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    if (destination) {
      resolveMdtpRedirectUrl(destination);
    }
  };

  return (
    <Link data-tracking-type='Outbound' data-tracking-target={trackingTarget} data-module='govuk-button' href='#' onClick={handleClick}>
      {label}
    </Link>
  );
};

export default TesLink;
