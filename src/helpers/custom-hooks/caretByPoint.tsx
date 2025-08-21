// caretByPoint.ts
type Point = { relX: number; relY: number };
type SavedCaret = {
    rowId: string;
    collapsed: boolean;
    start: Point;
    end?: Point;
};

let lastCaret: SavedCaret | null = null;

export function saveCaretByPoint(rowId: string, rootEl: HTMLElement) {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;

    const range = sel.getRangeAt(0);
    const rootRect = rootEl.getBoundingClientRect();

    // start rect
    const startRange = range.cloneRange();
    startRange.collapse(true);
    const startRect = startRange.getClientRects()[0];
    if (!startRect) return;

    const bookmark: SavedCaret = {
        rowId,
        collapsed: sel.isCollapsed,
        start: {
            // +1 nudges inside the row to avoid hitting borders
            relX: (startRect.left - rootRect.left) + 1,
            relY: (startRect.top - rootRect.top) + 1,
        },
    };

    // end rect if thereβs a selection
    if (!sel.isCollapsed) {
        const endRange = range.cloneRange();
        endRange.collapse(false);
        const endRect = endRange.getClientRects()[0] || startRect;
        bookmark.end = {
            relX: (endRect.left - rootRect.left) + 1,
            relY: (endRect.top - rootRect.top) + 1,
        };
    }

    lastCaret = bookmark;
}

export function restoreCaretByPoint(rowId: string) {
    if (!lastCaret || lastCaret.rowId !== rowId) return;

    const el = document.getElementById("custom-editor" + rowId) as HTMLElement | null;
    if (!el) return;

    const rootRect = el.getBoundingClientRect();
    const absStartX = rootRect.left + lastCaret.start.relX;
    const absStartY = rootRect.top + lastCaret.start.relY;

    const doc: any = document;
    let startRange: Range | null = null;

    if (typeof document.caretRangeFromPoint === "function") {
        startRange = document.caretRangeFromPoint(absStartX, absStartY);
    } else if (typeof doc.caretPositionFromPoint === "function") {
        const pos = doc.caretPositionFromPoint(absStartX, absStartY);
        if (pos) {
            startRange = document.createRange();
            startRange.setStart(pos.offsetNode, pos.offset);
            startRange.collapse(true);
        }
    }

    if (!startRange) return;

    el.focus({ preventScroll: true });

    const sel = window.getSelection();
    sel?.removeAllRanges();

    if (lastCaret.collapsed || !lastCaret.end) {
        sel?.addRange(startRange);
        return;
    }

    // restore selection end
    const absEndX = rootRect.left + lastCaret.end.relX;
    const absEndY = rootRect.top + lastCaret.end.relY;
    let endRange: Range | null = null;

    if (typeof document.caretRangeFromPoint === "function") {
        endRange = document.caretRangeFromPoint(absEndX, absEndY);
    } else if (typeof doc.caretPositionFromPoint === "function") {
        const pos = doc.caretPositionFromPoint(absEndX, absEndY);
        if (pos) {
            endRange = document.createRange();
            endRange.setStart(pos.offsetNode, pos.offset);
            endRange.collapse(true);
        }
    }

    if (endRange) {
        const union = document.createRange();
        union.setStart(startRange.startContainer, startRange.startOffset);
        union.setEnd(endRange.startContainer, endRange.startOffset);
        sel?.addRange(union);
    } else {
        sel?.addRange(startRange);
    }
}