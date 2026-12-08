import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import P2TaxCodeChangeExplainer from './index';

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key
  })
}));

jest.mock('../../../../../components/helpers/setPageTitleHelpers', () => jest.fn());

jest.mock('../../ErrorPage/errorMessage', () => ({
  __esModule: true,
  default: () => <div>ErrorMessage</div>
}));

jest.mock('./components/P2TaxCodeChangePage', () => ({
  __esModule: true,
  default: () => <div>TaxCodeChangePage</div>
}));

jest.mock('../../../../../components/helpers/LoadingSpinner/LoadingWrapper', () => ({
  __esModule: true,
  default: ({ children }: any) => <>{children}</>
}));

describe('P2TaxCodeChangeExplainer', () => {
  const getDataAsync = jest.fn();

  const defaultProps = {
    taxCodeIdentifier: 123,
    eventType: 'P2',
    redirectCurrentYearPage: jest.fn(),
    redirecLatestEventPage: jest.fn(),
    redirectToViewTimelineDetailsPage: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();

    (globalThis as any).PCore = {
      getDataPageUtils: () => ({
        getDataAsync
      })
    };
  });

  it('renders the explainer page when data is returned', async () => {
    getDataAsync.mockResolvedValue({
      data: [
        {
          Customer: {
            TaxSummaryList: [
              {
                pyTemplateDataField: 'P2'
              }
            ]
          }
        }
      ]
    });

    render(<P2TaxCodeChangeExplainer {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText('TaxCodeChangePage')).toBeInTheDocument();
    });
  });

  it('renders the error page when the API returns pyErrors', async () => {
    getDataAsync.mockResolvedValue({
      data: [
        {
          pyErrors: {
            pyMessages: [
              {
                pyErrorMessage: ['ERROR']
              }
            ]
          }
        }
      ]
    });

    render(<P2TaxCodeChangeExplainer {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText('ErrorMessage')).toBeInTheDocument();
    });
  });

  it('renders the error page when the API rejects', async () => {
    getDataAsync.mockRejectedValue(new Error('fail'));

    render(<P2TaxCodeChangeExplainer {...defaultProps} />);

    await waitFor(() => {
      expect(screen.getByText('ErrorMessage')).toBeInTheDocument();
    });
  });

  it('sends the taxCodeIdentifier as a number', async () => {
  getDataAsync.mockResolvedValue({
    data: [
      {
        Customer: {
          TaxSummaryList: [{}]
        }
      }
    ]
  });

  render(<P2TaxCodeChangeExplainer {...defaultProps} />);

  await waitFor(() => {
    expect(getDataAsync).toHaveBeenCalled();
  });

  expect(getDataAsync).toHaveBeenCalledWith(
    'D_P2Digital',
    'root',
    {
      taxCodeIdentifier: 123
    },
    {},
    {},
    {
      invalidateCache: true
    }
  );
});
});
