export interface P2DataItem {
  Description: string;
  Language: 'EN' | 'CY';
}

export interface P2TimelineItem {
  DisplayDate: string;
  EmploymentSequenceNumber: number;
  IntegerSortingHolder: number;
  Content: P2DataItem[];
  ActiveOccupationalPension: boolean;
}

export interface TaxSummary {
  TimeLineView: P2TimelineItem[];
}

export interface Customer {
  TaxSummaryList: TaxSummary[];
}

export interface P2AnnualCodingResponse {
  Customer: Customer;
}
