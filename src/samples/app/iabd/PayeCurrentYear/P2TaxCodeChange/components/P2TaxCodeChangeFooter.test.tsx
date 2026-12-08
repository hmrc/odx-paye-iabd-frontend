import { render, screen } from '@testing-library/react';
import P2TaxCodeChangeFooter from './P2TaxCodeChangeFooter';

jest.mock('react-markdown', () => ({
  __esModule: true,
  default: ({ children }: any) => <div>{children}</div>
}));

jest.mock('hmrc-gds-react-components', () => ({
  Heading: ({ children }: any) => <h2>{children}</h2>
}));

describe('P2TaxCodeChangeFooter', () => {
  describe('Given the footer is rendered', () => {
    describe('When the component loads', () => {
      it('Then the footer markdown content is rendered', () => {
        render(<P2TaxCodeChangeFooter value={'## WHAT_HAPPENS_NEXT\n\nTHIS_IS_FOR_INFO_ONLY_NOT_DO_ANYTHING_UNLESS_CHANGED'} />);

        const matches = screen.getAllByText(
          (_, element) =>
            element?.textContent?.includes('WHAT_HAPPENS_NEXT') &&
            element?.textContent?.includes('THIS_IS_FOR_INFO_ONLY_NOT_DO_ANYTHING_UNLESS_CHANGED')
        );

        expect(matches.length).toBeGreaterThan(0);
      });
    });
  });
});
