import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import P2AnnualCodingRepository from './P2AnnualCodingRepository';

const mockNavigate = jest.fn();
const mockGoTo = jest.fn();
const mockUseLocation = jest.fn();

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
  useLocation: () => mockUseLocation()
}));

jest.mock('../../../../components/helpers/hooks/useCustomNavigate', () => ({
  __esModule: true,
  default: () => mockGoTo
}));

jest.mock('../../../../components/helpers/utils', () => ({
  formatDate: (value: string) => value
}));

jest.mock('../PayeCurrentYear/P2TaxCodeChange/P2Helpers/explainerUtil', () => ({
  getDescription: (content: any[]) => content?.[0]?.Description ?? 'No description'
}));

jest.mock('../ErrorPage/errorMessage', () => ({
  __esModule: true,
  default: () => <div>ErrorMessage</div>
}));

jest.mock('../../../../components/BaseComponents/MainWrapper', () => ({
  __esModule: true,
  default: {
    Main: ({ children }: any) => <div>{children}</div>,
    Section: ({ children }: any) => <div>{children}</div>
  }
}));

jest.mock('../../../../components/BaseComponents/MainWrapper/MainWrapperFull', () => ({
  __esModule: true,
  default: ({ children, title }: any) => (
    <div data-testid='main-wrapper'>
      <h1>{title}</h1>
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

jest.mock('hmrc-gds-react-components', () => {
  const Card = ({ children }: any) => <li>{children}</li>;

  Card.Header = ({ children, ...props }: any) => (
    <div {...props}>{children}</div>
  );

  Card.Body = ({ children, ...props }: any) => (
    <div {...props}>{children}</div>
  );

  return {
    Heading: ({ children, headingLevel, ...props }: any) => {
      const Tag = `h${headingLevel || 1}` as keyof JSX.IntrinsicElements;
      return <Tag {...props}>{children}</Tag>;
    },
    Link: ({ children, href, onClick, ...props }: any) => (
      <a href={href} onClick={onClick} {...props}>
        {children}
      </a>
    ),
    CardContainer: ({ children }: any) => <ul>{children}</ul>,
    Card
  };
});

jest.mock('../../../AppSelector/payeRoutes', () => ({
  __esModule: true,
  default: {
    RESTRICTED_REDIRECTION: {
      P2_TAX_CODE_CHANGE_EXPLAINER: '/paye/summary/annual-coding/tax-code-change',
      P2_NEXT_YEAR_TAX_CODE_CHANGE_EXPLAINER: '/paye/next-tax-year/tax-code-change',
      COMPARE_YOUR_INCOME_TAX_DETAILS: '/paye/compare-income-tax-details'
    }
  }
}));

describe('P2AnnualCodingRepository', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockUseLocation.mockReturnValue({
      state: {
        timeline: [
          {
            DisplayDate: '2025-08-27',
            Content: [
              {
                Description: 'Your tax code for Sainsbury’s will change from 6 April 2027',
                Language: 'EN'
              }
            ]
          }
        ],
        error: []
      }
    });
  });

  it('renders timeline items when the location state contains timeline data', async () => {
    render(<P2AnnualCodingRepository currentTaxYear={2026} nextTaxYear={2027} />);

    await waitFor(() => {
      expect(screen.getByText('Your tax code for Sainsbury’s will change from 6 April 2027')).toBeInTheDocument();
    });

    expect(screen.getByText('2025-08-27')).toBeInTheDocument();
  });

  it('navigates to the tax code change explainer when a timeline item is clicked', async () => {
    render(<P2AnnualCodingRepository currentTaxYear={2026} nextTaxYear={2027} />);

    await waitFor(() => {
      expect(screen.getByText('Your tax code for Sainsbury’s will change from 6 April 2027')).toBeInTheDocument();
    });

    fireEvent.click(
      screen.getByRole('link', {
        name: /Your tax code for Sainsbury’s will change from 6 April 2027/i
      })
    );

    expect(mockNavigate).toHaveBeenCalledWith('/paye/next-tax-year/tax-code-change', {
      state: {
        timelineDetails: {
          DisplayDate: '2025-08-27',
          Content: [
            {
              Description: 'Your tax code for Sainsbury’s will change from 6 April 2027',
              Language: 'EN'
            }
          ]
        }
      }
    });
  });

  it('navigates back when the back link is clicked', () => {
    render(<P2AnnualCodingRepository currentTaxYear={2026} nextTaxYear={2027} />);

    fireEvent.click(screen.getByRole('button'));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it('navigates to check your tax code when the comparison link is clicked', () => {
    render(<P2AnnualCodingRepository currentTaxYear={2026} nextTaxYear={2027} />);

    fireEvent.click(
      screen.getByRole('link', {
        name: /COMPARE_INCOME_TAX_DETAILS/i
      })
    );

    expect(mockGoTo).toHaveBeenCalledWith('/paye/compare-income-tax-details', { redirect: true });
  });

  it('renders the error message when location state error is present', () => {
    mockUseLocation.mockReturnValue({
      state: {
        timeline: [],
        error: ['Something went wrong']
      }
    });

    render(<P2AnnualCodingRepository currentTaxYear={2026} nextTaxYear={2027} />);

    expect(screen.getByText('ErrorMessage')).toBeInTheDocument();
  });

  it('does not crash when timeline is empty', () => {
    mockUseLocation.mockReturnValue({
      state: {
        timeline: [],
        error: []
      }
    });

    render(<P2AnnualCodingRepository currentTaxYear={2026} nextTaxYear={2027} />);

    expect(screen.getByText('HOW_YOUR_TAX CODE WILL_CHANGE')).toBeInTheDocument();
  });

  it('renders singular CODE when timeline has one item', () => {
    mockUseLocation.mockReturnValue({
      state: {
        timeline: [{}],
        error: []
      }
    });

    render(<P2AnnualCodingRepository currentTaxYear={2026} nextTaxYear={2027} />);
    expect(screen.getByText('HOW_YOUR_TAX CODE WILL_CHANGE')).toBeInTheDocument();
  });

  it('renders plural CODES when timeline has multiple items', () => {
    mockUseLocation.mockReturnValue({
      state: {
        timeline: [{}, {}],
        error: []
      }
    });
    render(<P2AnnualCodingRepository currentTaxYear={2026} nextTaxYear={2027} />);
    expect(screen.getByText('HOW_YOUR_TAX CODES WILL_CHANGE')).toBeInTheDocument();
  });
});
