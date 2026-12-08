import { Heading } from 'hmrc-gds-react-components';
import ReactMarkdown from 'react-markdown';

interface P2TaxCodeChangeFooterProps {
  value?: string;
}

export default function P2TaxCodeChangeFooter({ value }: P2TaxCodeChangeFooterProps) {
  return (
    <>
      <ReactMarkdown
        components={{
          h2: ({ children }) => (
            <Heading headingLevel={2} className='govuk-heading-m'>
              {children}
            </Heading>
          ),
          p: ({ children }) => <p className='govuk-body'>{children}</p>
        }}
      >
        {value}
      </ReactMarkdown>
    </>
  );
}
