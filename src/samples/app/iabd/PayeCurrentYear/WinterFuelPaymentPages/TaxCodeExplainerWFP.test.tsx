import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaxCodeExplainerWFP from './TaxCodeExplainerWFP';
import { mockNavigate } from '../../../../../../tests/mocks/routerMocks';

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}));

const tMock = jest.fn(k => k);
jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: tMock })
}));

jest.mock('@pega/auth/lib/sdk-auth-manager', () => ({
  getSdkConfig: jest.fn().mockResolvedValue({
    serverConfig: {
      sdkContentServerUrl: 'http://mock-content-server',
      sdkHmrcURL: 'http://mock-hmrc-url'
    }
  })
}));

const setPageTitleMock = jest.fn();
jest.mock('../../../../../components/helpers/setPageTitleHelpers', () => ({
  __esModule: true,
  default: () => setPageTitleMock()
}));

const scrollToTopMock = jest.fn();
const formatCurrencyMock = jest.fn((value, truncate) => (truncate ? `£${value}-trunc` : `£${value}`));

jest.mock('../../../../../components/helpers/utils', () => ({
  scrollToTop: () => scrollToTopMock(),
  formatCurrency: (value, truncate) => formatCurrencyMock(value, truncate)
}));

jest.mock('hmrc-odx-features-and-functions', () => ({
  withPageTracking: Component => Component
}));

const renderWFP = (props = {}) => {
  return render(
    <TaxCodeExplainerWFP
      taxCodeSourceAmount='600'
      comingFromPage='UnderstandYourTaxCodePage'
      redirectToUnderstandYourTaxPage={jest.fn()}
      redirectToViewTimelineDetailsPage={jest.fn()}
      {...props}
    />
  );
};

describe('TaxCodeExplainerWFP behaviour', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Given the explainer page loads', () => {
    it('Then it sets the page title and scrolls to the top', () => {
      renderWFP();

      expect(setPageTitleMock).toHaveBeenCalledTimes(1);
      expect(scrollToTopMock).toHaveBeenCalledTimes(1);
    });
  });

  describe('Given the user clicks the back link', () => {
    it('Then it navigates back using the router', () => {
      renderWFP({
        comingFromPage: 'UnderstandYourTaxCodePage'
      });

      const backLink = screen.getByRole('link', { name: 'BACK' });
      fireEvent.click(backLink);

      expect(mockNavigate).toHaveBeenCalledWith(-1);
    });
  });

  describe('Given winter fuel payment details are displayed', () => {
    it('Then key translation strings are used', () => {
      renderWFP();

      const expectedKeys = [
        'YOU_AUTOMATICALLY_RECEIVED',
        'PAYMENT_TO_HELP_WHC',
        'THIS_IS_WFP_BRITAIN_PENSION_SCOTLAND',
        'IT_PAID_BY_DWP',
        'INCOME_BELOW_WINTER_FUEL_PAYMENT_CHARGE_THRESHOLD',
        'INCOME_ABOVE_WINTER_FUEL_PAYMENT_CHARGE_THRESHOLD',
        'HOW_WE_COLLECT_PAYMENT',
        'TO_COLLECT_OWE_ADJUSTED_YOUR_TAX_CODE'
      ];

      expectedKeys.forEach(key => {
        expect(tMock).toHaveBeenCalledWith(key);
      });
    });

    it('Then numeric values are formatted correctly', () => {
      renderWFP({
        taxCodeSourceAmount: '600'
      });

      expect(formatCurrencyMock).toHaveBeenCalledWith('600', undefined);
    });
  });
});
