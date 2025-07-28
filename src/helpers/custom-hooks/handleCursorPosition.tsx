// utils/selection.ts
let lastCaretRange: Range | null = null;

export const saveCaretRange = (range: Range | null) => {
    lastCaretRange = range ? range.cloneRange() : null;
};

export const getSavedCaretRange = (): Range | null => {
    return lastCaretRange;
};

export const insertHtmlAtCaret = (html: string, range: Range | null) => {
    if (!range) return;

    const fragment = range.createContextualFragment(html);
    range.deleteContents();
    range.insertNode(fragment);

    range.collapse(false); // Move cursor after inserted content

    const sel = window.getSelection();
    if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
    }
};
