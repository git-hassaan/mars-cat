export interface ISegment {
  segmentCount: number;
  target: string;
  source: any;
  id: number;
  sl: string;
  tl: string;
  state: string;
  words: string;
  tSegmentId: number;
  sSegmentId: number;
  isLocked: boolean;
  propagation: boolean;
  propagationId: number;
  name: string;
  code: string;
  autoTranslationStatus: string;
  tStatusType: string;
  tStatusValue: string;
}

export interface IHistory {
  id: string | number;
  history: string;
}

export interface IAppState {
  undoHistory: IHistory[];
  redoHistory: IHistory[];
  data: ISegment[];
  pagination: any;
  showCode: boolean;
  showWhiteSpace: boolean;
  filters: any;
  selected: string | number;
  segmentData: ISegment[];
  concordSearch: any;
  user_type: any;
  selectedRow: any;
}
