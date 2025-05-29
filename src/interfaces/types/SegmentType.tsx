export interface ISegment {
  segmentCount: number;
  isPropagationOn: number;
  target: string;
  source: any;
  id: number;
  sl: string;
  tl: string;
  state: string;
  words: string;
  tSegmentId: number;
  sSegmentId: number;
  tStatusType: string;
  tStatusValue: string;
  engine: string;
  isLocked: boolean;
  propagation: boolean;
  propagationId: number;
  name: string;
  code: string;
  isConfirmed: boolean;
  key: number;
  previousTStatusType: any;
  previousTStatusValue: any;
  previousState: any
}

export interface IHistory {
  id: string | number;
  history: string;
  state: string;
  tStatusType: string;
  tStatusValue: string;
}

export interface IAppState {
  undoHistory: IHistory[];
  redoHistory: IHistory[];
  data: ISegment[];
  pagination: any;
  segments: any;
  segmentId: any;
  showCode: boolean;
  showWhiteSpace: boolean;
  filters: any;
  // selected: string | number;
  // selectedKey: number;
  formatter: any;
  concordSearch: any;
  addNewTerm: any;
  user_type: any;
  // selectedRow: any;
  selectedService: any;
  selectedLanguage: any;
  selectedFile: any;
  searchFilters: any;
  searchCounts: any;
  hitSearchFilters: any;
  hitCopyAllPages: any;
  hitPreTranslationAllPages: any;
  autoPopulateIntegerVal: any;
  hitMachineTranslationAllPages: any;
  hitTrackChanges: any;
  translationDataLoading: any;
  expandReplace: any;
  expandSearch: any;
  segmentFilters: any;
  currentUser: any;
  projectSettings: any;
  isConfirmed: any;
  ignoreScroll: any;
  isActionStateChanged: any;
  qaReport: any;
  // selectedSegments: any;
  hitHistory: boolean;
  hitClearAllSegments: any;
  acceptRejectCurrentPage: any;
  hitConfirmAllSegments: any;
  updatedSegment: any;
  mtpeService: number;
  fontSize: string;
  hideDeletedContent: boolean;
}
