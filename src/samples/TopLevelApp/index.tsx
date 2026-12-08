import React, { useEffect, useState } from 'react';
import { BrowserRouter } from 'react-router-dom';

import { getSdkConfig } from '@pega/auth/lib/sdk-auth-manager';
import AppSelector from '../AppSelector';
import useEventTracking from '../app/iabd/eventTrackingConfig';
import { GOVUKFrontendProvider } from 'hmrc-gds-react-components';

const TopLevelApp = () => {
  const [basepath, setBasepath] = useState('');

  useEventTracking();


  useEffect(() => {
    getSdkConfig()
      .then(sdkConfig => {
        const url = new URL(sdkConfig.serverConfig.sdkContentServerUrl);
        setBasepath(url.pathname);
      })
      .catch(error => {
        console.error('Error fetching SDK config:', error);
      });
  }, []);

   return (basepath &&
    <GOVUKFrontendProvider>
      <BrowserRouter basename={basepath}>
        <AppSelector />
      </BrowserRouter>
    </GOVUKFrontendProvider>
  );
};

export default TopLevelApp;
