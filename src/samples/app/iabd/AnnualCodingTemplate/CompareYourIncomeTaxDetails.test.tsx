import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import CompareYourIncomeTaxDetails from './CompareYourIncomeTaxDetails';

const mockNavigate = jest.fn();
const mockGetPageDataAsync = jest.fn();

jest.mock('hmrc-odx-features-and-functions', () => ({
  __esModule: true,
  withPageTracking: (Component: any) => Component,
  AnalyticsConfigProvider: ({ children }: any) => <>{children}</>,
  useAnalyticsConfig: () => ({})
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key
  })
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate
}));

jest.mock('../../../../components/BaseComponents/MainWrapper/MainWrapperFull', () => ({
  __esModule: true,
  default: ({ children, title }: any) => (
    <div data-testid='main-wrapper'>
      {title}
      {children}
    </div>
  )
}));

jest.mock('../../../../components/BaseComponents/Button/Button', () => ({
  __esModule: true,
  default: ({ children, onClick, ...props }: any) => (
    <button type='button' onClick={onClick} {...props}>
      {children}
    </button>
  )
}));

jest.mock('hmrc-gds-react-components', () => ({
  Heading: ({ children }: any) => <h1>{children}</h1>,
  Link: ({ children, onClick, href }: any) => (
    <a href={href} onClick={onClick}>
      {children}
    </a>
  )
}));

describe('CompareYourIncomeTaxDetails', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockGetPageDataAsync.mockResolvedValue({
      pyURLContent: 'https://example.com/redirect'
    });

    (globalThis as any).PCore = {
      getDataPageUtils: () => ({
        getPageDataAsync: mockGetPageDataAsync
      })
    };

    Object.defineProperty(window, 'location', {
      value: { assign: jest.fn() },
      writable: true
    });
  });

  it('renders the main heading and explanatory text', () => {
    render(<CompareYourIncomeTaxDetails taxYearStartDate='2026-04-06' />);

    expect(screen.getByText('COMPARE_YOUR_INCOME_TAX_DETAILS')).toBeInTheDocument();
    expect(
      screen.getByText(
        content =>
          content.includes('YOU_CAN_NOW_SEE_HOW_MUCH_TAX_YOU_WILL_PAY_FROM') &&
          content.includes('AND_COMPARE_IT_WITH_WHAT_YOU_PAY_THIS_YEAR')
      )
    ).toBeInTheDocument();
    expect(screen.getByText('KEEPING_YOUR_PAY_AND_PENSION_DETAILS_UP_TO_DATE')).toBeInTheDocument();
  });

  it('navigates back when the back link is clicked', () => {
    render(<CompareYourIncomeTaxDetails taxYearStartDate='2026-04-06' />);

    fireEvent.click(screen.getAllByRole('button')[0]);

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it('requests the MDTP redirect URL and redirects when the details link is clicked', async () => {
    render(<CompareYourIncomeTaxDetails taxYearStartDate='2026-04-06' />);

    fireEvent.click(screen.getByRole('link', { name: 'CHECK_YOUR_INCOME_TAX_COMPARISON' }));

    await waitFor(() => {
      expect(mockGetPageDataAsync).toHaveBeenCalledWith('D_PAYERedirectURL', 'root', {
        ContinueURL: '/check-income-tax/income-tax-comparison'
      });
    });

    expect(window.location.assign).toHaveBeenCalledWith(expect.stringContaining('https://example.com/redirect'));
  });
});
