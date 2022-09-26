export interface ISegment {
  id: string | number;
  sl: string;
  tl: string;
  source: string;
  target: string;
  propagation: boolean;
  propagationId: number;
  name: string;
  code: string;
}

export interface IHistory {
  id: string | number;
  history: string;
}

export interface IAppState {
  undoHistory: IHistory[];
  redoHistory: IHistory[];
  data: ISegment[];
  showCode: boolean;
  showWhiteSpace: boolean;
  filters: ISegment[];
  segmentData: ISegment[];
  concordSearch: any;
  selected: string | number;
}
