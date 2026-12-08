import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LandingPage from './LandingPage';
import PAYE_ROUTES from '../../AppSelector/payeRoutes';
import { fetchAnnualCoding, fetchPAYELanding, formatDate } from '../../../components/helpers/utils';

const mockRedirectCurrentYearPage = jest.fn();
const mockHandleLinkClick = jest.fn();
const mockGoTo = jest.fn();
const mockNavigate = jest.fn();
const mockUseOutletContext = jest.fn();

jest.mock('hmrc-odx-features-and-functions', () => ({
  __esModule: true,
  withPageTracking: (Component: any) => Component
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key
  })
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
  useOutletContext: (...args: any[]) => mockUseOutletContext(...args)
}));

jest.mock('../../../components/helpers/hooks/useCustomNavigate', () => ({
  __esModule: true,
  default: () => mockGoTo
}));

jest.mock('../../../components/helpers/utils', () => ({
  fetchPAYELanding: jest.fn(),
  fetchAnnualCoding: jest.fn(),
  formatDate: jest.fn((value: string) => (value ? value : ''))
}));

jest.mock('../../../components/BaseComponents/MainWrapper/MainWrapperFull', () => ({
  __esModule: true,
  default: ({ children, title }: any) => (
    <div>
      <h1>{title}</h1>
      {children}
    </div>
  )
}));

jest.mock('./ErrorPage/delayedErrorMessage', () => ({
  __esModule: true,
  default: ({ showInstantly }: any) => <div data-testid='delayed-error-message'>{showInstantly ? 'UnauthCitizen' : 'Error'}</div>
}));

jest.mock('hmrc-gds-react-components', () => ({
  Heading: ({ children }: any) => <h3>{children}</h3>,
  Link: ({ children, href, onClick, className }: any) => (
    <a href={href} onClick={onClick} className={className}>
      {children}
    </a>
  )
}));

const mockGetDataAsync = jest.fn();

(globalThis as any).PCore = {
  getDataPageUtils: () => ({
    getDataAsync: mockGetDataAsync
  })
};
describe('LandingPage', () => {
  const baseProps = {
    redirectCurrentYearPage: mockRedirectCurrentYearPage,
    handleLinkClick: mockHandleLinkClick,
    userFullName: 'Test User'
  };

  const buildOutletContext = (overrides = {}) => ({
    setCustomerDetails: jest.fn(),
    customerDetails: { pyFullName: 'Test User' },
    setAccessGroup: jest.fn(),
    accessGroup: '',
    setAnnualCodingData: jest.fn(),
    annualCodingData: {
      Customer: {
        TaxSummaryList: [
          {
            AnnualCodingAvailable: 'yes',
            TaxYearStartDate: '2027-04-06',
            TaxYearEndDate: '2028-04-05',
            pyTemplateDataField: 'CHECKYOURTAXCODE'
          }
        ]
      }
    },
    setTaxYearStartDate: jest.fn(),
    taxYearStartDate: '2027-04-06',
    taxYearEndDate: '2028-04-05',
    taxYearCount: 1,
    ...overrides
  });

  beforeEach(() => {
    jest.clearAllMocks();

    (formatDate as jest.Mock).mockImplementation((value: string) => (value ? value : ''));
    mockUseOutletContext.mockReturnValue(buildOutletContext());
    (fetchPAYELanding as jest.Mock).mockResolvedValue({
      Customer: { pyFullName: 'Test User' },
      pyAccessGroup: null
    });

    (fetchAnnualCoding as jest.Mock).mockResolvedValue({
      Customer: {
        TaxSummaryList: [
          {
            AnnualCodingAvailable: 'yes',
            TaxYearStartDate: '2027-04-06',
            TaxYearEndDate: '2028-04-05',
            pyTemplateDataField: 'CHECKYOURTAXCODE'
          }
        ]
      }
    });
  });
  it('navigates to P2 annual coding page when D_P2AnnualCoding returns P2 data', async () => {
    const timeline = [
      {
        pyTemplateDataField: 'P2'
      }
    ];

    mockGetDataAsync.mockResolvedValue({
      data: [
        {
          Customer: {
            TaxSummaryList: [
              {
                TimeLineView: timeline
              }
            ]
          }
        }
      ]
    });

    mockUseOutletContext.mockReturnValue(
      buildOutletContext({
        annualCodingData: {
          Customer: {
            TaxSummaryList: [
              {
                AnnualCodingAvailable: 'Yes',
                TaxYearStartDate: '2027-04-06',
                TaxYearEndDate: '2028-04-05',
                pyTemplateDataField: 'P2ANNUALCODING'
              }
            ]
          }
        }
      })
    );

    render(<LandingPage {...baseProps} />);

    fireEvent.click(
      screen.getByRole('link', {
        name: /CHECK_NEXT_TAX_YEAR/i
      })
    );

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(PAYE_ROUTES.RESTRICTED_REDIRECTION.P2_ANNUAL_CODING, {
        state: {
          timeline,
          error: undefined
        }
      });
    });
  });
  it('renders the annual coding link when annual coding is available', () => {
    render(<LandingPage {...baseProps} />);

    expect(screen.getByRole('link', { name: /CHECK_NEXT_TAX_YEAR/i })).toBeInTheDocument();
    expect(formatDate).toHaveBeenCalledWith('2027-04-06');
    expect(formatDate).toHaveBeenCalledWith('2028-04-05');
  });

  it('displays the user full name', () => {
    render(<LandingPage {...baseProps} />);

    expect(screen.getByText('Test User')).toBeInTheDocument();
  });

  it('navigates to the Compare your Income Tax details (current and next tax year) route when annual coding is clicked', () => {
    render(<LandingPage {...baseProps} />);

    fireEvent.click(screen.getByRole('link', { name: /CHECK_NEXT_TAX_YEAR/i }));

    expect(mockGoTo).toHaveBeenCalledWith(PAYE_ROUTES.RESTRICTED_REDIRECTION.COMPARE_YOUR_INCOME_TAX_DETAILS, { redirect: true });
  });

  it('does not render annual coding when unavailable', () => {
    mockUseOutletContext.mockReturnValue(
      buildOutletContext({
        annualCodingData: {
          Customer: {
            TaxSummaryList: [
              {
                AnnualCodingAvailable: 'No',
                TaxYearEndDate: '2028-04-05',
                TaxYearStartDate: '2027-04-06'
              }
            ]
          }
        }
      })
    );

    render(<LandingPage {...baseProps} />);

    expect(screen.queryByRole('link', { name: /CHECK_NEXT_TAX_YEAR/i })).not.toBeInTheDocument();
  });

  it('calls redirectCurrentYearPage for the current tax year link', () => {
    render(<LandingPage {...baseProps} />);

    fireEvent.click(screen.getByRole('link', { name: /CHECK_CURRENT_TAX_YEAR/i }));

    expect(mockRedirectCurrentYearPage).toHaveBeenCalledTimes(1);
  });

  it('calls handleLinkClick for the history link', () => {
    render(<LandingPage {...baseProps} />);

    fireEvent.click(screen.getByRole('link', { name: /VIEW_EMPLOYMENT_PENSION_INCOME_TAX_HISTORY/i }));

    expect(mockHandleLinkClick).toHaveBeenCalledWith('/check-income-tax/income-tax-history');
  });

  it('calls handleLinkClick for the national insurance link', () => {
    render(<LandingPage {...baseProps} />);

    fireEvent.click(screen.getByRole('link', { name: /VIEW_AND_SAVE_YOUR_NATIONAL_INSURANCE_NUMBER/i }));

    expect(mockHandleLinkClick).toHaveBeenCalledWith('/save-your-national-insurance-number');
  });

  it('fetches PAYE and annual coding data when outlet values are missing', async () => {
    const setCustomerDetails = jest.fn();
    const setAccessGroup = jest.fn();
    const setAnnualCodingData = jest.fn();
    const setTaxYearStartDate = jest.fn();

    mockUseOutletContext.mockReturnValue(
      buildOutletContext({
        customerDetails: undefined,
        annualCodingData: undefined,
        setCustomerDetails,
        setAccessGroup,
        setAnnualCodingData,
        setTaxYearStartDate
      })
    );

    render(<LandingPage {...baseProps} />);

    await waitFor(() => {
      expect(fetchPAYELanding).toHaveBeenCalledTimes(1);
      expect(fetchAnnualCoding).toHaveBeenCalledTimes(1);
    });

    expect(setCustomerDetails).toHaveBeenCalledWith({ pyFullName: 'Test User' });
    expect(setAccessGroup).toHaveBeenCalledWith(null);
    expect(setTaxYearStartDate).toHaveBeenCalledWith('2027-04-06');
    expect(setAnnualCodingData).toHaveBeenCalledWith({
      Customer: {
        TaxSummaryList: [
          {
            AnnualCodingAvailable: 'yes',
            TaxYearStartDate: '2027-04-06',
            TaxYearEndDate: '2028-04-05',
            pyTemplateDataField: 'CHECKYOURTAXCODE'
          }
        ]
      }
    });
  });

  it('does not refetch data when values are already present in the outlet', async () => {
    render(<LandingPage {...baseProps} />);

    await waitFor(() => {
      expect(fetchPAYELanding).not.toHaveBeenCalled();
      expect(fetchAnnualCoding).not.toHaveBeenCalled();
    });
  });

  it('shows the delayed error message for UnauthCitizen accessGroup', () => {
    mockUseOutletContext.mockReturnValue(
      buildOutletContext({
        accessGroup: 'PAYE:UnauthCitizen'
      })
    );

    render(<LandingPage {...baseProps} />);

    expect(screen.getByText('UnauthCitizen')).toBeInTheDocument();
  });

  it('shows the delayed error message for the dev UnauthCitizen accessGroup', () => {
    mockUseOutletContext.mockReturnValue(
      buildOutletContext({
        accessGroup: 'PAYE_Dev:UnauthCitizen'
      })
    );

    render(<LandingPage {...baseProps} />);

    expect(screen.getByText('UnauthCitizen')).toBeInTheDocument();
  });

  it('handles a failed PAYE landing fetch without crashing', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => undefined);

    (fetchPAYELanding as jest.Mock).mockRejectedValueOnce(new Error('fetch failed'));

    mockUseOutletContext.mockReturnValue(
      buildOutletContext({
        customerDetails: undefined
      })
    );

    render(<LandingPage {...baseProps} />);

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });

    consoleSpy.mockRestore();
  });

  it('handles a failed annual coding fetch without crashing', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => undefined);

    (fetchAnnualCoding as jest.Mock).mockRejectedValueOnce(new Error('fetch failed'));

    mockUseOutletContext.mockReturnValue(
      buildOutletContext({
        annualCodingData: undefined
      })
    );

    render(<LandingPage {...baseProps} />);

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });

    consoleSpy.mockRestore();
  });
});
