export interface ISegment{
    id: string|number,
    sl: string,
    tl: string,
    s: string,
    t: string,
}

export interface IHistory{
    id: string|number,
    history: string,
}

export interface IManageHistory{
    undoHistory: IHistory[],
    redoHistory: IHistory[]
}