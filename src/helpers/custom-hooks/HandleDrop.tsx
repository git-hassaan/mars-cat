import { renderTags } from "src/helpers";

const getQueryParam = (parameterName: string) => {
    const urlSearchParams = new URLSearchParams(window.location.search);
    return urlSearchParams.get(parameterName) as string;
};

const getLanguageDirection = (str: string) => {
    if (str) {
        const rightLang = ['arc', 'dv', 'fa', 'ha', 'he',
            'khw', 'ks', 'ku', 'ps', 'ur', 'yi', 'ar']
        const lang = str?.split("-");
        if (rightLang.find((item) => item === lang[0])) {
            return 'rtl';
        } else {
            return 'ltr';
        }
    }
}

const getImageAlt = (tagSource: string) => {
    // Extract parameters from URL made by tagSource
    const url = new URL(tagSource);
    const params = new URLSearchParams(url.search);
    const name = params.get('name');
    const type = params.get('type')?.replace('/', "");

    const sourceLanguage = localStorage.getItem('sl') || "";
    const targetLanguage = getQueryParam('tl');

    const sourceDirection = getLanguageDirection(sourceLanguage);
    const targetDirection = getLanguageDirection(targetLanguage);

    const draggedFromTarget = localStorage.getItem('dragFromTarget');
    const notSameLanguage = sourceDirection !== targetDirection;
    const isRtl = draggedFromTarget === 'false' && notSameLanguage;

    // Determine alt value based on extracted parameters
    let altValue = '';
    if (type === '1') {
        altValue = isRtl ? `{:${name}}` : `{${name}:}`;
    } else if (type === '2') {
        altValue = isRtl ? `{${name}:}` : `{:${name}}`;
    } else if (type === '3') {
        altValue = `{:${name}:}`;
    }

    return altValue;
}

const isTag = (text: string) => {
    return /^(\{[a-zA-Z\d]+:\})|(\{:[a-zA-Z\d]+\})|(\{:[a-zA-Z\d]+:\})$/ig.test(text);
}

const isImageSource = (text: string) => {
    return text.includes(`${process.env?.REACT_APP_ENDPOINT}tags-images/`);
}

const stringToNodes = (htmlString: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    const fragment = document.createDocumentFragment();

    Array.from(doc.body.childNodes).forEach(node => {
        fragment.appendChild(node);
    });
    return fragment;
}

export const handleDrop = ({ e, dragSelectionRange, setDragSelectionRange, appStateData, appDispatch }: any) => {

    const data = e.dataTransfer?.getData('text/plain');
    if (!data) return;

    // Add history for the segment from where the tag is being dropped
    const draggedRowId = localStorage.getItem('dragRowId');
    const dragFromTarget = localStorage.getItem('dragFromTarget');
    const draggedSegment = appStateData.find((item: any) => item.id == draggedRowId);

    if (draggedSegment && !draggedSegment.isLocked && dragFromTarget) {

        setTimeout(() => {
            appDispatch({
                type: "ADD_HISTORY",
                payload: {
                    id: draggedSegment.id,
                    history: draggedSegment.target.replaceAll(/<img\s+alt="(.*?)"[^>]*>/g, (_: any, altValue: any) => altValue),
                    state: draggedSegment.state,
                    tStatusType: draggedSegment.tStatusType,
                    tStatusValue: draggedSegment.tStatusValue,
                    isDropped: true
                },
            });
        }, 100);
    }

    if (dragSelectionRange) {
        dragSelectionRange.deleteContents();
        setDragSelectionRange(null);
    }

    if (e.dataTransfer && e.dataTransfer.getData('text/plain')) {
        const selection = window.getSelection();
        if (selection && !selection.isCollapsed) {
            const range = selection.getRangeAt(0);
            const container = range.commonAncestorContainer;

            if (container && (container as HTMLElement).isContentEditable) {
                range.deleteContents(); // actually remove selected content
            }
        }
    }

    let tagSource = e.dataTransfer?.getData("text/plain");
    const sourceLanguage = localStorage.getItem('sl') || "";
    const targetLanguage = getQueryParam('tl');
    const sourceDirection = getLanguageDirection(sourceLanguage);
    const targetDirection = getLanguageDirection(targetLanguage);
    const draggedFromTarget = localStorage.getItem('dragFromTarget');
    const notSameLanguage = sourceDirection !== targetDirection;
    const isRtl = draggedFromTarget === 'false' && notSameLanguage;

    if (isRtl && tagSource?.includes('/tags-images/')) {
        tagSource = tagSource.replace(/(\/tags-images\/)(1|2)(\?name=\d+&type=)(1|2|3)/, (match: any, prefix: any, id: any, query: any, type: any) => {
            if (type === "3") return match; // Keep type=3 unchanged
            const newId = id === "1" ? "2" : "1";
            const newType = type === "1" ? "2" : "1";
            return `${prefix}${newId}${query}${newType}`;
        });
    }

    // Place caret at drop position
    const range = document.caretRangeFromPoint
        ? document.caretRangeFromPoint(e.clientX, e.clientY)
        : (e as any).range; // Fallback

    if (range) {
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);

        const span = document.createElement('span');
        span.className = 'dropped-temp';

        if (isImageSource(tagSource)) {
            const imgElement = document.createElement("img");
            imgElement.alt = getImageAlt(tagSource);
            imgElement.src = tagSource;
            span.appendChild(imgElement);
            range.insertNode(span);
        } else if (isTag(tagSource)) {
            span.appendChild(stringToNodes(renderTags(tagSource, true)));
            range.insertNode(span);
        } else {
            span.textContent = data;
            range.insertNode(span);
        }
    }
}