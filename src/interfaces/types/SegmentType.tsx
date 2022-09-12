export interface ISegment {
  id: string | number;
  sl: string;
  tl: string;
  s: string;
  t: string;
  state: string;
  words: string;
  tSegmentId: string | number;
  sSegmentId: string | number;
  __typename: string;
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
  filters: any;
}
