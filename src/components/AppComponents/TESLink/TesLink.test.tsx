import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TesLink from './TesLink';

jest.mock('hmrc-gds-react-components', () => ({
  Link: ({ children, href, onClick, ...props }: any) => (
    <a href={href} onClick={onClick} {...props}>
      {children}
    </a>
  )
}));

describe('TesLink', () => {
  const mockGetPageDataAsync = jest.fn();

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

  describe('Given the link is rendered', () => {
    describe('When the component loads', () => {
      it('Then the label and tracking attributes are displayed', () => {
        render(
          <TesLink
            label='CHECK_YOUR_INCOME_TAX_COMPARISON'
            destination='/check-income-tax/income-tax-comparison'
            trackingTarget='/check-income-tax/income-tax-comparison'
          />
        );

        const link = screen.getByRole('link', { name: 'CHECK_YOUR_INCOME_TAX_COMPARISON' });

        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', '#');
        expect(link).toHaveAttribute('data-tracking-type', 'Outbound');
        expect(link).toHaveAttribute('data-tracking-target', '/check-income-tax/income-tax-comparison');
        expect(link).toHaveAttribute('data-module', 'govuk-button');
      });
    });
  });

  describe('Given the user clicks the link', () => {
    describe('When the link is selected', () => {
      it('Then the MDTP redirect URL is requested and the browser redirects', async () => {
        render(
          <TesLink
            label='CHECK_YOUR_INCOME_TAX_COMPARISON'
            destination='/check-income-tax/income-tax-comparison'
            trackingTarget='/check-income-tax/income-tax-comparison'
          />
        );

        fireEvent.click(screen.getByRole('link', { name: 'CHECK_YOUR_INCOME_TAX_COMPARISON' }));

        await waitFor(() => {
          expect(mockGetPageDataAsync).toHaveBeenCalledWith('D_PAYERedirectURL', 'root', {
            ContinueURL: '/check-income-tax/income-tax-comparison'
          });
        });

        expect(window.location.assign).toHaveBeenCalledWith(expect.stringContaining('https://example.com/redirect'));
      });
    });
  });
});
