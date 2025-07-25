import { renderTags } from "./RenderTags";

// This function will allow tags and text to drop into the translation
export const handleDropAfter = ({ event, row, appState, appDispatch, handleInput, handleSelect, onSaveSegments }: any) => {
    if (!row.isLocked) {

        const draggedRowId = localStorage.getItem('dragRowId');
        const draggedSegment = appState.data.find((item: any) => item.id == draggedRowId);

        appDispatch({
            type: "TAG_DROPPED", payload: { id: row.id, handleSelect }
        });

        setTimeout(() => {
            const dom = document.getElementById('custom-editor' + row.id);
            const updatedTranslation = renderTags(
                dom?.innerHTML?.replaceAll(
                    /<img\s+alt="(.*?)"[^>]*>/g,
                    (_: any, altValue: any) => altValue
                ) as string,
                true
            );

            if (draggedSegment && !draggedSegment.isLocked) {
                appDispatch({
                    type: "UPDATE_TRANSLATION_DATA",
                    payload: {
                        id: draggedSegment.id,
                        target: draggedSegment.target,
                        tStatusType: draggedSegment.tStatusType === "TM" ? "cTM"
                            : draggedSegment.tStatusType === "MT" ? "cMT" : draggedSegment.tStatusType,
                        tStatusValue: draggedSegment.tStatusValue,
                        isStateUpdated: true,
                    },
                });
            }

            handleInput(event, row);
            handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters, });
            appDispatch({ type: 'UPDATE_TRANSLATION_DATA_TAGS', payload: { segment: row, updatedTranslation }, });
            onSaveSegments(row, 1);

            // Reset cursor position after drop
            setTimeout(() => {
                const dropped: any = dom?.querySelector('.dropped-temp');
                if (dropped) {
                    const selRange = document.createRange();
                    selRange.setStartAfter(dropped);
                    selRange.collapse(true);

                    const sel = window.getSelection();
                    sel?.removeAllRanges();
                    sel?.addRange(selRange);

                    dropped.removeAttribute('class');
                }
            }, 0);

        }, 300);
    }
};