// utils/selection.ts
let lastCaretRange: Range | null = null;
let savedCaretMarkerId: string | null = null;


export const saveCaretRange = (range: Range | null) => {
    lastCaretRange = range ? range.cloneRange() : null;
};

export const getSavedCaretRange = (): Range | null => {
    return lastCaretRange;
};

export const restoreCaretFromMarker = () => {
    if (!savedCaretMarkerId) return;

    requestAnimationFrame(() => {
        const marker = document.getElementById(savedCaretMarkerId!);
        if (!marker) return;

        const range = document.createRange();
        range.setStartAfter(marker);
        range.collapse(true);

        const sel = window.getSelection();
        if (sel) {
            sel.removeAllRanges();
            sel.addRange(range);
        }

        // Optional: Save again if you want to reuse
        saveCaretRange(range.cloneRange());

        // Cleanup
        marker.remove();
        savedCaretMarkerId = null;
    });
};

export const insertHtmlAtCaret = (html: string, range: Range | null) => {
    if (!range) return;

    const markerId = 'caret-marker-' + Date.now(); // unique marker
    const marker = document.createElement('span');
    marker.id = markerId;
    marker.style.display = 'inline-block';
    marker.style.width = '0';
    marker.style.height = '1em';
    marker.style.overflow = 'hidden';

    // const fragment = range.createContextualFragment(html);
    // range.deleteContents();
    // range.insertNode(fragment);


    // range.collapse(false); // Move cursor after inserted content

    // const sel = window.getSelection();
    // if (sel) {
    //     sel.removeAllRanges();
    //     sel.addRange(range);
    // }

    const fragment = range.createContextualFragment(html);
    range.deleteContents(); // Remove selected text
    range.insertNode(fragment); // Insert TB content

    // Insert invisible marker after TB
    range.collapse(false);
    range.insertNode(marker);

    // Store the marker ID for later caret restoration
    savedCaretMarkerId = markerId;
};
