import React, { useState, useMemo, useEffect, useLayoutEffect, useRef } from "react";
import { TableContainer, Table, TableBody, TableRow, TableCell, Box, IconButton, CircularProgress, Tooltip } from "@material-ui/core";
import { withStyles, Theme } from '@material-ui/core/styles';
import { t } from "i18next";
import MoreHorizIcon from '@material-ui/icons/MoreHoriz';
import SaveIcon from '@material-ui/icons/Save';
import AssessmentIcon from '@material-ui/icons/Assessment';

import { renderTags, trackChanges } from "src/helpers";
import GetIcon from "../translation-table/GetIcon";
import useStyles from "../../pages/home/HomeStyles";
import * as Icons from "src/material-ui";
import CustomNoRowsOverlay from "../bottom-bar/CustomNoRowsOverlay";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";
import { flushSync } from "react-dom";
import { handleDrop } from "src/helpers/custom-hooks/HandleDrop";
import { handleDropAfter } from "src/helpers/custom-hooks/HandleDropAfter";

import { saveCaretRange } from "src/helpers/custom-hooks/handleCursorPosition";
import { restoreCaretByPoint, saveCaretByPoint } from "src/helpers/custom-hooks/caretByPoint";

const VirtualizedTable = ({
    translationData, startIndex, endIndex, rowHeight, containerHeight, totalHeight, actionState, appState,
    appDispatch, handlePropagation, load, lastFocusedRow, changedRows, save, saveErrors, handleBothSearches,
    handleFocus, setPreviusTarget, previousTarget, restrictSave, setRestrictSave, onSaveSegments, setLastFocusedRow,
    handleTrackChange, TargetKeyDown, flag, menuData, setToggle, mergeSegment, getCurrentSegment,
    setNotConfirmed, headerData, setMTAlert, changeTab, setTempPage, checkDraft, handleInput,
    containerRef, setLock, handlePasteText, handleFocusStatusCell, multipleSelection, preventInput,
    getSegmentTitle, handleContextMenu, handleFocusInfo, handleFocusRowId, handleFocusSource,
    handleTargetClick, handleIconClick, check_apply_lock, HandleFormatButtons, setIsNumber,
    expanded, setValue, setTargetValue, renderLock, setIsLocked, toggleTabs, setToggleTabs, handleBeforeInput, isNumber,
    skipNextFocusUpdate, setSkipNextFocusUpdate }: any) => {

    const classes = useStyles({});

    // const containerRef = useRef<HTMLDivElement>(null);
    // const [scrollTop, setScrollTopState] = useState(0);

    // const [value, setValue] = useState("");
    // const [targetValue, setTargetValue] = useState("");
    // const [translationDataCount, setTranslationDataCount] = useState(0);

    const [virtualizedData, setVirtualizedData] = useState([])

    const [savedRows, setSavedRows] = useState<Map<string, string>>(new Map());
    const { selectedObj, handleSelect } = useSelectedObj();

    const [hoveredRowId, setHoveredRowId] = useState<string | null>(null);

    const [isComposing, setIsComposing] = useState(false);
    const [dragSelectionRange, setDragSelectionRange]: any = useState();

    const [lastFocusedRowId, setLastFocusedRowId] = useState<string | null>(null);

    const [lastCaretRowId, setLastCaretRowId] = useState<string | null>(null);



    const getQueryParam = (parameterName: any) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(parameterName);
    };
    const role = getQueryParam('role');
    const unwrapSpans = (html: string): string => {
        const div = document.createElement('div');
        div.innerHTML = html;

        const unwrap = (el: HTMLElement) => {
            const spans = el.querySelectorAll('span');
            spans.forEach(span => {
                const parent = span.parentNode;
                while (span.firstChild) {
                    parent?.insertBefore(span.firstChild, span);
                }
                parent?.removeChild(span);
            });
        };

        unwrap(div);
        return div.innerHTML;
    };
    // useLayoutEffect
    useEffect(() => {

        let updateRows: any = [];
        // Update rows based on `translationData`
        const updatedData = appState.data.map((item: any) => {
            const existingRow = translationData.find((row: any) => row.id === item.id);
            if (existingRow) {
                existingRow.state = item.state;
                existingRow.tStatusType = item.tStatusType;
                existingRow.tStatusValue = item.tStatusValue;
                existingRow.isLocked = item.isLocked;
                existingRow.target = unwrapSpans(existingRow.target
                    .replace(/<img\s+alt="(.*?)"[^>]*>/g, '$1')
                    .replace(/<ins\b[^>]*>(.*?)<\/ins>/g, '<ins>$1</ins>'));
            }
            return existingRow || item;
        });

        // Populate `updateRows` with data in the range of `startIndex` to `endIndex`
        updateRows = updatedData.slice(startIndex, endIndex);

        flushSync(() => {
            setVirtualizedData(updateRows);
        });

        // Check if `selectedObj?.selectedRow` exists in `updateRows`
        const isSelectedRowInUpdate = updateRows.some(
            (row: any) => row.id === selectedObj?.selectedRow?.id
        );

        if (!isSelectedRowInUpdate && selectedObj?.selectedRow) {
            const currentRow = translationData.find((row: any) => row.id === selectedObj?.selectedRow?.id);

            // Get the previous target value from the `savedRows` Map
            const previousTarget = savedRows.has(selectedObj?.selectedRow?.id)
                ? savedRows.get(selectedObj?.selectedRow?.id)
                : null;

            // If the row is removed from updateRows and the target has changed, or if it's not saved yet

            // && !savedRows.has(selectedObj?.selectedRow?.id) removed from below condition to handle save on scroll
            if (
                currentRow &&
                (previousTarget !== currentRow.target)
            ) {

                appDispatch({ type: 'UPDATE_TRANSLATION_DATA', payload: currentRow });
                // Find all img tags and replace them with their alt values using regEx

                // Save the target and mark the row as saved
                if (appState.translationDataLoading === false) {
                    onSaveSegments(currentRow, 1);
                }

                // Update the savedRows state with the current row ID and target
                setSavedRows((prevSavedRows) => {
                    const updatedSavedRows = new Map(prevSavedRows);
                    updatedSavedRows.set(selectedObj?.selectedRow?.id, currentRow.target); // Save the target value
                    return updatedSavedRows;
                });

                // appDispatch({ type: 'UPDATE_TRANSLATION_DATA', payload: currentRow });
            }
        }

    }, [startIndex, endIndex, appState.data, savedRows, appState.isConfirmed, renderLock, appState.renderLock]);

    useEffect(() => {
        let time_out = setTimeout(() => {
            if (actionState.trackChanges) {
                virtualizedData.forEach((el: any) => {
                    let row = document.getElementById('custom-editor' + el.id);
                    if (row && !row.getAttribute('data-beforeinput-applied')) {
                        row.addEventListener('beforeinput', trackChanges);
                        row.setAttribute('data-beforeinput-applied', 'true'); // Mark as applied
                    }
                });
            }
            if ((appState.searchFilters.source !== "" && appState.searchFilters.source !== undefined) || (appState.searchFilters.target !== "" && appState.searchFilters.target !== undefined)) {
                handleBothSearches([".sourceText", ".targetText"], [appState.searchFilters.source, appState.searchFilters.target], markOption);
            }
            clearTimeout(time_out);
        }, 500);
        // focusSelectedSegment()
    }, [startIndex, endIndex, virtualizedData]);


    // To handle WhiteSpace with ZeroWidthSpace

    useEffect(() => {
        // Avoid disrupting user text selection
        const selection = window.getSelection();
        const isUserSelectingText = selection && selection.toString().length > 0;

        if (isUserSelectingText) {
            return; // ✅ Skip update if user is selecting
        }

        // Iterate over all rows in the data
        virtualizedData.forEach((row: any) => {
            const selectedRow = document.getElementById('custom-editor' + row.id);

            if (selectedRow) {
                let updatedContent = selectedRow.innerHTML;

                // Parse the stored positions of Zero-Width Spaces
                let originalZWSPositions = JSON.parse(selectedRow.getAttribute('data-zws-positions') || '[]');

                if (actionState.showWhiteSpace) {
                    // If whiteSpace is ON, replace Zero-Width Spaces with normal spaces and track positions
                    if (originalZWSPositions.length === 0) {
                        // Track positions of Zero-Width Spaces
                        let tempContent = updatedContent;
                        originalZWSPositions = [];

                        // Find and replace Zero-Width Spaces with normal spaces, storing the positions
                        updatedContent = updatedContent.replace(/&#8203;|&#x200B;|&ZeroWidthSpace;|\u200B|\uFEFF/g, (match, offset) => {
                            originalZWSPositions.push(offset);
                            return ' '; // Replace with a normal space
                        });

                        // Store the positions of the replaced Zero-Width Spaces in the row's attribute
                        selectedRow.setAttribute('data-zws-positions', JSON.stringify(originalZWSPositions));
                    }

                    // Mark the row as modified so we know it has been processed
                    selectedRow.setAttribute('data-modified', 'true');
                } else {
                    // If whiteSpace is OFF, revert spaces back to Zero-Width Spaces based on stored positions
                    if (selectedRow.getAttribute('data-modified') === 'true') {
                        // Convert spaces back to Zero-Width Spaces only at stored positions
                        let splitContent = updatedContent.split('');

                        originalZWSPositions.forEach((pos: any) => {
                            if (splitContent[pos] === ' ') {
                                splitContent[pos] = '&#8203;'; // Revert to Zero-Width Space
                            }
                        });

                        // Join the content back into a string
                        updatedContent = splitContent.join('');

                        // Clear the ZWS positions attribute after reverting
                        selectedRow.setAttribute('data-zws-positions', '[]');

                        // Mark the row as unmodified after reverting
                        selectedRow.setAttribute('data-modified', 'false');
                    }
                }

                // Update the row's innerHTML with the modified content
                selectedRow.innerHTML = updatedContent;
                // const span = document.getElementById('custom-editor' + row.id);
                // if (span && span.firstChild && span.firstChild.nodeType === Node.TEXT_NODE) {
                //     (span.firstChild as Text).textContent = updatedContent;
                // }
            }
        });
    }, [actionState.showWhiteSpace, selectedObj?.selectedRow?.id])

    // To place cursor at the end after scroll

    // function placeCaretAtEnd(el: HTMLElement) {
    //     if (!el) return;
    //     const range = document.createRange();
    //     const sel = window.getSelection();
    //     range.selectNodeContents(el);
    //     range.collapse(false); // false = end
    //     if (sel) {
    //         sel.removeAllRanges();
    //         sel.addRange(range);
    //     }
    // }

    // useEffect(() => {
    //     // When virtualization re-renders visible rows
    //     if (lastFocusedRowId) {
    //         const el = document.getElementById("custom-editor" + lastFocusedRowId);
    //         if (el) {
    //             requestAnimationFrame(() => {
    //                 placeCaretAtEnd(el);   // 👈 always move caret to end
    //             });
    //         }
    //     }
    // }, [virtualizedData, lastFocusedRowId]);

    function rememberCaret(rowId: string) {
        const root = document.getElementById("custom-editor" + rowId) as HTMLElement | null;
        if (!root) return;
        saveCaretByPoint(rowId, root);
        setLastCaretRowId(rowId);
    }

    useEffect(() => {
        if (!lastCaretRowId) return;

        // Wait for layout & your other effects to settle
        const raf1 = requestAnimationFrame(() => {
            const raf2 = requestAnimationFrame(() => {
                restoreCaretByPoint(lastCaretRowId);
            });
            // cleanup inner raf
            return () => cancelAnimationFrame(raf2);
        });

        return () => cancelAnimationFrame(raf1);
    }, [virtualizedData, startIndex, endIndex]);

    useEffect(() => {
        if (!lastCaretRowId) return;

        const t = setTimeout(() => restoreCaretByPoint(lastCaretRowId), 520); // just after your 500ms work
        return () => clearTimeout(t);
    }, [virtualizedData, startIndex, endIndex]);

    // Function to save the cursor position
    function saveCaretPosition() {
        const selection: any = window.getSelection();
        if (!selection.rangeCount) return null;
        const range = selection.getRangeAt(0);

        return {
            range,
            startContainer: range.startContainer,
            startOffset: range.startOffset,
            endContainer: range.endContainer,
            endOffset: range.endOffset,
        };
    }

    // Function to traverse and update text nodes dynamically
    function updateContent(selectedRow: any) {
        if (selectedRow) {
            traverseAndUpdate(selectedRow, actionState.showWhiteSpace);
        }
    }
    // Helper function to recursively traverse and update text and <br> nodes
    function traverseAndUpdate(node: Node, showWhiteSpace: boolean) {
        const childNodes = Array.from(node.childNodes); // Create a copy to avoid live NodeList issues
        childNodes.forEach((child) => {
            if (child.nodeType === Node.TEXT_NODE) {
                let textContent = child.nodeValue || '';

                if (showWhiteSpace) {
                    // Ensure `↵` is added only once before each newline
                    // if (!textContent.includes('↵')) {
                    //     textContent = textContent.replace(/\n/g, '↵\n');
                    // }

                    // Remove existing extra ↵ before adding new ones
                    textContent = textContent.replace(/↵+/g, '');
                    textContent = textContent.replace(/\n/g, '↵\n');
                } else {
                    textContent = textContent.replace(/↵/g, '');
                }

                child.nodeValue = textContent;
            }
            else if (child.nodeType === Node.ELEMENT_NODE) {
                if (child.nodeName === 'BR') {
                    if (showWhiteSpace) {
                        // put ↵ BEFORE the <br>
                        const arrowText = document.createTextNode('↵');
                        node.insertBefore(arrowText, child);
                    } else {
                        const prevText = child.previousSibling as Text | null;
                        if (prevText?.nodeType === Node.TEXT_NODE && prevText.nodeValue) {
                            prevText.nodeValue = prevText.nodeValue.replace(/↵/g, '');
                        }
                    }
                } else {
                    traverseAndUpdate(child, showWhiteSpace);
                }
            }
        });
    }


    // Function to restore the cursor position
    function restoreCaretPosition(caretPosition: any) {
        if (!caretPosition) return;

        const selection: any = window.getSelection();
        selection.removeAllRanges();

        const newRange = document.createRange();
        newRange.setStart(caretPosition.startContainer, caretPosition.startOffset);
        newRange.setEnd(caretPosition.endContainer, caretPosition.endOffset);

        selection.addRange(newRange);
    }

    function handleInputChange(event: InputEvent, selectedRow: any) {
        const caretPosition = saveCaretPosition(); // Save the caret position before DOM updates

        //if (actionState.showWhiteSpace && event.inputType !== " " && composition && event.inputType !== 'insertParagraph') {
        //event.inputType='insertCompositionText'

        //if whitespace is on and updateContent only for enterPragh or enter key
        if (actionState.showWhiteSpace) {
            //run updateContent only if enter key pressed
            if (event.inputType == 'insertParagraph') {
                // Update content to ensure correct display of ↵
                // Update the content with new ↵ on real-time line breaks  
                updateContent(selectedRow);
            }
        }

        restoreCaretPosition(caretPosition); // Restore the caret position after updates
    }

    const inputHandlerRef = React.useRef<(e: any) => void>();

    useEffect(() => {
        const selectedRow: any = document.getElementById('custom-editor' + selectedObj?.selected);
        if (selectedRow) {
            const handleInput = (e: any) => handleInputChange(e, selectedRow);

            // Update the ref with the current handler
            inputHandlerRef.current = handleInput;

            // Remove and add the listener
            selectedRow.removeEventListener('input', inputHandlerRef.current);
            selectedRow.addEventListener('input', inputHandlerRef.current);

            return () => {
                selectedRow.removeEventListener('input', inputHandlerRef.current);
            };
        }
    }, [selectedObj?.selected]);



    useEffect(() => {
        virtualizedData.forEach((row: any) => {
            const selectedRowSource: any = document.getElementById('source-td' + row.id);
            const selectedRowTarget: any = document.getElementById('custom-editor' + row.id);
            // Event listener for input changes to update the content dynamically

            // Initial content update when the page loads
            updateContent(selectedRowSource);
            updateContent(selectedRowTarget);
        });
    }, [actionState.showWhiteSpace, virtualizedData]);


    // const focusSelectedSegment = () => {
    //     if (appState.selectedRow && appState.selected) {
    //         const doc = document.getElementById("custom-editor" + appState.selectedRow.id);
    //         if (doc && document.activeElement !== doc) {
    //             doc.focus();

    //             // Place the caret at the end of the contenteditable element
    //             const range = document.createRange();
    //             const selection = window.getSelection();

    //             range.selectNodeContents(doc);
    //             range.collapse(false); // Collapse the range to the end
    //             selection?.removeAllRanges();
    //             selection?.addRange(range);
    //         }
    //     }
    // }



    const [markOption, setMarkOption]: any = useState({
        'separateWordSearch': false,
        diacritics: true,
        accuracy: "partially",
        debug: false,
        caseSensitive: false,
        'done': function (totalMatches: any) {
            // if (totalMatches) {
            //     setTranslationDataCount(totalMatches);
            // }
            // else {
            //     setTranslationDataCount(0);
            // }
        }
    });

    const LightTooltipError = withStyles((theme: Theme) => ({
        tooltip: {
            backgroundColor: theme.palette.common.white,
            color: 'red',
            border: '1px solid #E0E0E0',
            fontSize: 12,
            margin: '2px 0'
        },
    }))(Tooltip);

    // Memoize start and end index calculations
    const offsetY = useMemo(() => startIndex * rowHeight, [startIndex, rowHeight]);

    const style = (): any => {
        return {
            WebkitUserModify: "read-only",
        };
    };


    const markXMLTags = (source: string) => {
        return source.replace(/(&lt;.*?&gt;)/g, '<span style="color:#f77d3d">$1</span>');
    };

    const markXMLTagsTarget = (target: string) => {

        return target.replace(/(&lt;.*?&gt;)/g, '<span style="color:#f77d3d">$1</span>');
    };

    const getLanguageStyle = (str: string) => {
        const rightLang = ['arc', 'dv', 'fa', 'ha', 'he',
            'khw', 'ks', 'ku', 'ps', 'ur', 'yi', 'ar']
        const lang = str?.split("-");
        if (rightLang.find((item: any) => item === lang[0])) {
            const styl: any = { direction: 'rtl', textAlign: 'right' };
            return styl;
        } else {
            const styl: any = { direction: 'ltr', textAlign: 'left' };
            return styl;
        }
    }

    const LightTooltip = withStyles((theme: Theme) => ({
        tooltip: {
            backgroundColor: theme.palette.common.white,
            color: '#494949',
            border: '1px solid #E0E0E0',
            fontSize: 12,
            margin: '2px 0'
        },
    }))(Tooltip);

    const convertImgToAlt = (rowHTML: string): string => {
        // Create a temporary DOM element to manipulate the innerHTML
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = rowHTML;

        // Convert NodeList to an array to avoid live collection issues
        const imgTags = Array.from(tempDiv.getElementsByTagName('img'));

        // Replace all img tags with their alt values
        imgTags.forEach(img => {
            const altText = img.alt;
            img.replaceWith(document.createTextNode(altText));
        });

        return tempDiv.innerHTML;
    }

    function insertTrackedSpace(row: any) {
        const selection = window.getSelection();
        if (!selection || !selection.rangeCount) return;

        const range = selection.getRangeAt(0);
        const selectedContent = range.extractContents(); // Extract selected content

        const parentNode = selection.anchorNode?.parentNode;
        const isInsideIns = parentNode && parentNode.nodeName === "INS";

        // Helper to recursively process selected content and remove <ins> nodes
        function processNode(node: Node): Node | null {
            if (node.nodeType === Node.ELEMENT_NODE) {
                const el = node as HTMLElement;

                if (el.tagName === "INS") {
                    // Skip <ins> nodes and their children entirely
                    return null;
                }

                // Clone element and process its children recursively
                const clone = el.cloneNode(false) as HTMLElement;
                el.childNodes.forEach(child => {
                    const processedChild = processNode(child);
                    if (processedChild) {
                        clone.appendChild(processedChild);
                    }
                });
                return clone;
            } else if (node.nodeType === Node.TEXT_NODE) {
                // Keep text nodes as is
                return node.cloneNode();
            }

            // Ignore other node types
            return null;
        }

        // Process all child nodes of the extracted selection
        const delContentFragment = document.createDocumentFragment();
        selectedContent.childNodes.forEach(child => {
            const processed = processNode(child);
            if (processed) {
                delContentFragment.appendChild(processed);
            }
        });

        // Wrap processed content in <del> if there is any and not inside <ins>
        if (delContentFragment.childNodes.length > 0 && !isInsideIns) {
            const del = document.createElement("del");
            // del.setAttribute("data-trackchange", "delete");
            del.appendChild(delContentFragment);
            range.insertNode(del);

            // Move range after <del>
            range.setStartAfter(del);
            range.setEndAfter(del);
        }

        // Insert tracked space as <ins>
        const ins = document.createElement("ins");
        ins.innerHTML = "&nbsp;";
        // ins.setAttribute("data-trackchange", "insert");

        range.insertNode(ins);

        // Move caret after the inserted <ins>
        range.setStartAfter(ins);
        range.setEndAfter(ins);

        selection.removeAllRanges();
        selection.addRange(range);
    }

    const getErrorReportTitle: any = (errorReport: any) => {

        if (errorReport) {
            return (
                <span>
                    <ul style={{ padding: '0 !important', margin: '0 !important', listStyle: 'none' }}>
                        <li style={{ marginLeft: '-3em', padding: '0 !important', margin: '0 !important' }}>
                            <strong>TER:</strong>  {errorReport?.TER != null ? Number(errorReport.TER).toFixed(4) : ''}
                        </li>

                        {/* <li style={{ marginLeft: '-3em', padding: '0 !important', margin: '0 !important' }}>
                            <strong>Distance:</strong> {errorReport.editDistance}
                        </li>

                        <li style={{ marginLeft: '-3em', padding: '0 !important', margin: '0 !important' }}>
                            <strong>Shift Operations:</strong> {errorReport.shiftOperations}
                        </li> */}
                    </ul>
                </span>
            );
        }

        return null;
    }

    return (
        <div
            id="virtualized-table"
            ref={containerRef}
            style={{
                marginBottom: expanded ? '48px' : '100px', overflowY: virtualizedData?.length ? 'scroll' : 'hidden',
                height: `${containerHeight + (expanded ? 40 : 43)}px`,
                padding: '8px',
            }}
        >
            {appState.translationDataLoading ?
                <Box style={{ minHeight: 300 }} display={'flex'} alignItems={"center"} justifyContent={"center"}>
                    <CircularProgress disableShrink />
                </Box> : <>
                    <div style={{ height: `${totalHeight + 50}px`, position: 'relative' }}>
                        <div style={{ transform: `translateY(${offsetY}px)` }}>
                            {/*<Table>*/}
                            <TableContainer id={'table_container'} className={classes.tableContainer}>
                                <Table
                                    id="translation-table"
                                    // className={`${classes.translationTable} custom-table ${actionState.showWhiteSpace ? 'space' : ''}`}
                                    className={`${classes.translationTable} custom-table ${actionState.showWhiteSpace ? 'space' : ''} ${appState.hideDeletedContent ? 'hideDeleted' : ''}`}

                                    aria-label="simple table"
                                >
                                    <TableBody id="custom-table">

                                        {virtualizedData && virtualizedData.length == 1 && translationData[0]?.source == "" && <CustomNoRowsOverlay />}

                                        {virtualizedData && virtualizedData.map((row: any, ind: any) => (
                                            <React.Fragment key={row.id}>

                                                {row.source != "" ? <TableRow
                                                    style={{ height: `${rowHeight}px`, borderBottom: '1px solid #ccc' }}
                                                    onBlur={() => appDispatch({ type: "SET_HISTORY", payload: row.id })}
                                                    key={row.id}
                                                    className={`${selectedObj?.selectedSegments?.some((item: any) => item.id === row.id) ? "active" : ""}`}
                                                    id={"row" + row?.id}
                                                    onMouseEnter={() => setHoveredRowId(row.id)}
                                                    onMouseLeave={() => setHoveredRowId(null)}
                                                >
                                                    <TableCell
                                                        contentEditable={appState.selectedService.isAssigned === 1 ? true : false}
                                                        suppressContentEditableWarning={true}
                                                        id={"row-id" + row.id}
                                                        onFocus={(e: any) => { e.preventDefault(); handleFocusRowId(e, row); setPreviusTarget(row.target) }}
                                                        onMouseOver={() => { setLock(row.isLocked) }}
                                                        onClick={(e: any) => {
                                                            if (!e.ctrlKey) {
                                                                // appDispatch({
                                                                //     type: "SET_SELECTED",
                                                                //     payload: [row.id, row.key]
                                                                // });
                                                                handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });

                                                            }
                                                            handlePropagation();
                                                            setPreviusTarget(row.target);
                                                            multipleSelection(e, row)
                                                        }}
                                                        onKeyDown={(e: any) => preventInput(e)}

                                                        onMouseDown={() => { document.getElementById("row-id" + row.id)!.style.caretColor = "transparent" }}
                                                        // className={classes.hideCursor}
                                                        className={`${classes.hideCursor} ${selectedObj?.selectedSegments?.some((item: any) => item.id === row.id) ? "active" : ""}`}
                                                        onContextMenu={() => {
                                                            if (selectedObj?.selectedSegments?.length <= 1) {
                                                                // appDispatch({
                                                                //     type: "SET_SELECTED",
                                                                //     payload: [row.id, row.key]
                                                                // });
                                                                handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });

                                                            }

                                                            handlePropagation();
                                                            setPreviusTarget(row.target)
                                                        }}
                                                    >
                                                        <Box
                                                            style={style()}
                                                            display="flex"
                                                            justifyContent="space-between"
                                                            alignItems="baseline"
                                                        >
                                                            <Box textAlign={'center'} className={classes.segId}>{row.key}</Box>


                                                            {row.isPropagationOn !== 2 && <Box marginLeft={"4px"} >
                                                                <IconButton
                                                                    style={{ padding: "8px" }}
                                                                    onClick={(e) => {

                                                                        // const updatedObjects = translationData.map((obj: any) => ({
                                                                        //   ...obj,
                                                                        //   isPropagationOn: obj.id == row.id ? (obj.isPropagationOn == 1 ? 0 : 1) : obj.isPropagationOn,
                                                                        // }));

                                                                        // // Update the state with the new array of objects
                                                                        // setTranslationData(updatedObjects);
                                                                        appDispatch({
                                                                            type: "UPDATE_PROPAGATION", payload: row.id
                                                                        });
                                                                        // row.isPropagationOn = row.isPropagationOn == 1 ? 0 : 1;

                                                                        // onSaveSegments(row, 1)
                                                                    }}
                                                                >
                                                                    <Icons.LinkOutlinedIcon
                                                                        color={
                                                                            row.isPropagationOn == 1
                                                                                ? "primary"
                                                                                : "disabled"
                                                                        }
                                                                        className="font_14"
                                                                    />
                                                                </IconButton>
                                                            </Box>}

                                                        </Box>
                                                    </TableCell>

                                                    <TableCell
                                                        className="sourceText"
                                                        style={{ fontSize: appState?.fontSize || "14px" }}
                                                        id={"source-td" + row.id}
                                                        contentEditable={appState.selectedService.isAssigned === 1 ? true : false}
                                                        suppressContentEditableWarning={true}
                                                        onFocus={(e: any) => handleFocusSource(e, row)}
                                                        onDrop={(e) => e.preventDefault()}
                                                        onDrag={() => localStorage.setItem('dragFromTarget', 'false')}
                                                        onKeyDown={(e: any) => preventInput(e)}
                                                        onInput={(e: any) => handleInput(e, row)}
                                                        onClick={(e: any) => {
                                                            if (!e.ctrlKey) {
                                                                handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });
                                                            }
                                                            handlePropagation();
                                                            multipleSelection(e, row)
                                                        }}
                                                        onContextMenu={() => {
                                                            if (selectedObj?.selectedSegments?.length <= 1) {
                                                                handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });
                                                            }
                                                            handlePropagation();
                                                            setPreviusTarget(row.target)
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                ...style(),
                                                                ...getLanguageStyle(headerData?.sl?.code),
                                                                ...(getLanguageStyle(headerData?.sl?.code).direction === 'rtl' ? { marginRight: 10 } : {})
                                                            }}
                                                            dangerouslySetInnerHTML={{
                                                                __html: markXMLTags(renderTags(row.source, false)),
                                                            }}
                                                        />
                                                        {hoveredRowId === row.id && (
                                                            <a
                                                                id={"copy" + row?.id}
                                                                onClick={() => { handleIconClick(row) }}
                                                            >
                                                                <Icons.LogoutIcon
                                                                    className={`${classes.sourceIcon} custom_icon`}
                                                                    style={{ opacity: appState.selectedService.isAssigned === 0 ? 0.5 : 1 }}
                                                                />
                                                            </a>
                                                        )}
                                                    </TableCell>

                                                    <TableCell
                                                        contentEditable={appState.selectedService.isAssigned === 1 ? true : false}
                                                        suppressContentEditableWarning={true}
                                                        id={"status-cell" + row.id}
                                                        onFocus={(e: any) => { e.preventDefault(); handleFocusStatusCell(e, row); setPreviusTarget(row.target) }}
                                                        onMouseOver={() => { setLock(row.isLocked) }}
                                                        onClick={(e: any) => {
                                                            if (!e.ctrlKey) {
                                                                // appDispatch({
                                                                //     type: "SET_SELECTED",
                                                                //     payload: [row.id, row.key]
                                                                // });

                                                                handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });

                                                            }
                                                            handlePropagation();
                                                            setPreviusTarget(row.target);
                                                            multipleSelection(e, row);
                                                        }}
                                                        onKeyDown={(e: any) => preventInput(e)}
                                                        className={classes.hideCursor}
                                                        onContextMenu={() => {
                                                            if (selectedObj?.selectedSegments?.length <= 1) {
                                                                // appDispatch({
                                                                //     type: "SET_SELECTED",
                                                                //     payload: [row.id, row.key]
                                                                // });

                                                                handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });

                                                            }
                                                            handlePropagation();
                                                            setPreviusTarget(row.target)
                                                        }}
                                                    >
                                                        <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} style={style()}>
                                                            <Box>
                                                                {row.isLocked === true
                                                                    ? GetIcon(classes, "lock", "")
                                                                    : row.state === 'unconfirmed' ?
                                                                        <LightTooltip placement="bottom" title={'Blank Translation'}>
                                                                            {GetIcon(classes, row.state, row?.tStatusValue)}
                                                                        </LightTooltip>
                                                                        :
                                                                        GetIcon(classes, row.state, row?.tStatusValue)}
                                                            </Box>

                                                            {/* Conditionally render the loading icon */}
                                                            <Box>
                                                                {load && row.id === lastFocusedRow && changedRows.includes(row.id) || (isNumber && row.id === selectedObj?.selected) ? (
                                                                    <LightTooltip placement="bottom" title={'Saving...'}>
                                                                        <CircularProgress
                                                                            variant="indeterminate"
                                                                            disableShrink
                                                                            className={classes.top}
                                                                            classes={{
                                                                                circle: classes.circle,
                                                                            }}
                                                                            size={20}
                                                                            thickness={4}
                                                                        />
                                                                    </LightTooltip>
                                                                ) : (
                                                                    row.tStatusType === 'MT' || row.tStatusType === 'cMT' ? (
                                                                        <LightTooltip placement="bottom" title={row?.tStatusValue && JSON.parse(row?.tStatusValue)?.from}>
                                                                            <div>
                                                                                {GetIcon(classes, row?.tStatusType, row?.tStatusValue)}
                                                                            </div>
                                                                        </LightTooltip>
                                                                    ) : (
                                                                        <LightTooltip placement="bottom" title={row?.tStatusValue && JSON.parse(row?.tStatusValue)?.from}>
                                                                            <div>
                                                                                {GetIcon(classes, row?.tStatusType, row?.tStatusValue)}
                                                                            </div>
                                                                        </LightTooltip>
                                                                    )
                                                                )}
                                                            </Box>

                                                            <Box className={classes.loading}>

                                                                {(changedRows.includes(row.id) && !save && row.id === selectedObj?.selected && row.id !== lastFocusedRow) ? (

                                                                    <LightTooltip placement="bottom" title={'Unsaved'}>
                                                                        <MoreHorizIcon style={{ color: "#f77d3d" }} />
                                                                    </LightTooltip>

                                                                    // (load && row.id === lastFocusedRow) ? (
                                                                ) :
                                                                    (load && row.id === lastFocusedRow && !changedRows.includes(row.id)) ? (
                                                                        <LightTooltip placement="bottom" title={'Saving...'}>
                                                                            <CircularProgress
                                                                                variant="indeterminate"
                                                                                disableShrink
                                                                                className={classes.top}
                                                                                classes={{
                                                                                    circle: classes.circle,
                                                                                }}
                                                                                size={20}
                                                                                thickness={4}
                                                                            />
                                                                        </LightTooltip>
                                                                    ) :
                                                                        saveErrors.includes(row.id) ? (
                                                                            <div
                                                                                onClick={() => onSaveSegments(row, 0)}
                                                                                style={{ cursor: 'pointer' }}
                                                                                title={'Save'}
                                                                            >
                                                                                <SaveIcon style={{ color: "#f77d3d", cursor: 'pointer' }} />
                                                                            </div>)
                                                                            : null
                                                                }

                                                            </Box>
                                                        </Box>
                                                    </TableCell>


                                                    {/* {JSON.stringify(selectedObj)} */}
                                                    <TableCell
                                                        className="targetText"
                                                        id={"custom-editor" + row.id}
                                                        style={{
                                                            ...getLanguageStyle(row.tl),
                                                            fontSize: appState?.fontSize || "14px",
                                                            whiteSpace: "pre-wrap" // Ensure spaces are preserved
                                                        }}

                                                        suppressContentEditableWarning={true}
                                                        contentEditable={appState.selectedService.isAssigned === 1 &&
                                                            (!navigator.userAgent.toLowerCase().includes("firefox") || !load) ? true : false}
                                                        onFocus={(e: any) => {

                                                            if (skipNextFocusUpdate) {
                                                                setSkipNextFocusUpdate(false);
                                                                return;
                                                            }

                                                            handleFocus(e, row);
                                                            setPreviusTarget(document.getElementById("custom-editor" + row.id)?.innerHTML)
                                                            setLastFocusedRowId(row.id);   // 👈 track last focused row

                                                            setLastCaretRowId(String(row.id));  // track focused row id
                                                        }}

                                                        onKeyUp={() => { rememberCaret(row.id); }}    // add this handler

                                                        onCompositionStart={() => { setIsComposing(true); }}
                                                        onCompositionEnd={(e) => {
                                                            setIsComposing(false);
                                                            // Get the finalized input
                                                            const finalizedInput = e.currentTarget.innerHTML;

                                                            // Only add history after composition ends
                                                            handleInput({ target: { innerHTML: finalizedInput } }, row);
                                                        }}

                                                        onDragStart={(e) => {
                                                            localStorage.setItem('dragRowId', row.id);
                                                            const selection = window.getSelection();
                                                            if (selection && !selection.isCollapsed) {
                                                                setDragSelectionRange(selection.getRangeAt(0).cloneRange());
                                                            }
                                                        }}

                                                        onDrag={() => localStorage.setItem('dragFromTarget', 'true')}
                                                        onDrop={(e: any) => {
                                                            const data = e.dataTransfer?.getData('text/plain');
                                                            if (!actionState.trackChanges) {
                                                                e.preventDefault();
                                                                handleDrop({ e, dragSelectionRange, setDragSelectionRange, appStateData: appState.data, appDispatch })
                                                            } else {
                                                                // Add history for the segment from where the tag is being dropped
                                                                const draggedRowId = localStorage.getItem('dragRowId');
                                                                const dragFromTarget = localStorage.getItem('dragFromTarget');
                                                                const draggedSegment = appState.data.find((item: any) => item.id == draggedRowId);

                                                                if (draggedSegment && !draggedSegment.isLocked && dragFromTarget && data) {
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
                                                            }
                                                            handleDropAfter({ event: e, row, appState, appDispatch, handleInput, handleSelect, onSaveSegments })
                                                        }}

                                                        onKeyDown={(e: any) => {
                                                            handleTrackChange(e, row.id); setLastFocusedRow(row.id);
                                                            TargetKeyDown(selectedObj, handleSelect, e, appDispatch, appState, flag, menuData, setToggle, mergeSegment, getCurrentSegment, setRestrictSave,
                                                                setNotConfirmed, headerData, setMTAlert, changeTab, setValue, setTargetValue, setTempPage, actionState, toggleTabs, setToggleTabs)
                                                        }}
                                                        onClick={(e: any) => {
                                                            // if (selectedObj?.selectedRow.id !== row.id && selectedObj?.selectedRow.key !== row.key) {
                                                            // handleTargetClick(e, row);
                                                            // }

                                                            rememberCaret(row.id);

                                                            const selection = window.getSelection();
                                                            if (selection && selection.rangeCount > 0) {
                                                                const range = selection.getRangeAt(0);
                                                                saveCaretRange(range);
                                                            }
                                                        }}
                                                        onContextMenu={() => {

                                                            // appDispatch({
                                                            //     type: "SET_SELECTED",
                                                            //     payload: [row.id, row.key]
                                                            // });

                                                            handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });

                                                            {/*selectedObj?.selected = row.id;*/ }
                                                            handlePropagation();
                                                            setPreviusTarget(row?.target?.replace(/<meta[^>]+>/g));
                                                            setIsLocked(row.isLocked);

                                                        }}
                                                        // onMouseEnter={() => { setCaretPos(row); }}
                                                        // onKeyUp={(e: any) => { e?.preventDefault(); }}
                                                        onBlur={async (e) => {
                                                            const currentTarget: any = document.getElementById("custom-editor" + row.id)?.innerHTML;

                                                            rememberCaret(row.id);

                                                            if (restrictSave) {
                                                                e?.preventDefault();
                                                                setRestrictSave(true);
                                                            } else {
                                                                e?.preventDefault();
                                                                setRestrictSave(false);

                                                                if (currentTarget !== previousTarget) {
                                                                    setTimeout(() => {
                                                                        appDispatch({ type: 'UPDATE_TRANSLATION_DATA', payload: row });
                                                                    }, 500);

                                                                    await onSaveSegments(virtualizedData[ind], 0);

                                                                    // setSavedRows((prev) => {
                                                                    //     const updated = new Map(prev);
                                                                    //     updated.set(row.id, currentTarget);
                                                                    //     return updated;
                                                                    // });

                                                                    setPreviusTarget(currentTarget); // Update previusTarget after save
                                                                }
                                                                setLastFocusedRow(row.id);
                                                            }
                                                        }}

                                                        onInput={(e: any) => {
                                                            if (row.state !== "draft") {
                                                                checkDraft(row);
                                                            }

                                                            if (!isComposing) {
                                                                handleInput(e, row);
                                                            }

                                                            rememberCaret(row.id);
                                                        }}

                                                        onBeforeInput={(e: any) => {
                                                            if (navigator.userAgent.toLowerCase().includes("firefox") && load) {
                                                                e.preventDefault();
                                                                return;
                                                            }

                                                            if (row.isLocked) {
                                                                e.preventDefault();
                                                                return;
                                                            }

                                                            const nativeEvent: any = e.nativeEvent as InputEvent;
                                                            const insertedData: any = nativeEvent?.key; // e.g., " " or "a" or null for deletes

                                                            if (actionState.trackChanges && insertedData === " ") {
                                                                e.preventDefault(); // 🛑 Prevent default browser space
                                                                insertTrackedSpace(row); // ✅ Insert your custom <ins>&nbsp;</ins> or similar
                                                            }

                                                            handleBeforeInput(e, row);
                                                        }}

                                                        onSelect={() => {
                                                            HandleFormatButtons(row.id, appState);

                                                            const selection = window.getSelection();
                                                            if (selection && selection.rangeCount > 0) {
                                                                saveCaretRange(selection.getRangeAt(0));
                                                            }
                                                        }}
                                                        onMouseDown={(e: any) => {
                                                            if (e.button !== 0) return;

                                                            const value = row.source?.trim();
                                                            // const isNumberOnly = /^-?\d+(\.\d+)?$/.test(value);

                                                            const isNumberOnly = /^-?(\d{1,3}([,\.\u202F]\d{3})*|\d+)([.,]\d+)?$/.test(value);

                                                            const dom: any = document.getElementById("custom-editor" + row.id);
                                                            const domNode: any = document.createElement("div");
                                                            if (dom) {
                                                                domNode.innerHTML = dom?.innerHTML?.replaceAll(
                                                                    /<img\s+alt="(.*?)"[^>]*>/g,
                                                                    (_: any, altValue: any) => altValue
                                                                )
                                                            }
                                                            const textContent = domNode?.textContent || "";
                                                            if (isNumberOnly && textContent.trim() === "") {
                                                                setIsNumber(true);
                                                            } else {
                                                                setIsNumber(false);
                                                            }

                                                            const startX = e.clientX;
                                                            const startY = e.clientY;

                                                            const isSameRow = selectedObj?.selectedRow?.id === row.id && selectedObj?.selectedRow?.key === row.key;

                                                            const mouseUpHandler = (upEvent: MouseEvent) => {
                                                                document.removeEventListener("mouseup", mouseUpHandler);

                                                                const dx = Math.abs(upEvent.clientX - startX);
                                                                const dy = Math.abs(upEvent.clientY - startY);
                                                                const isClick = dx < 5 && dy < 5;

                                                                const selection = window.getSelection();
                                                                const hasSelection = selection && !selection.isCollapsed;

                                                                const doc = document as Document & {
                                                                    caretPositionFromPoint?: (x: number, y: number) => {
                                                                        offsetNode: Node;
                                                                        offset: number;
                                                                    } | null;
                                                                };

                                                                if (!isSameRow) {
                                                                    if (isClick || !hasSelection) {
                                                                        // Simple click or no selection — select row and preserve caret
                                                                        handleSelect({
                                                                            id: row.id,
                                                                            key: row.key,
                                                                            data: appState.data,
                                                                            segmentFilters: appState.segmentFilters,
                                                                        });

                                                                        rememberCaret(row.id);

                                                                        if (!hasSelection) {
                                                                            requestAnimationFrame(() => {
                                                                                const el: any = document.elementFromPoint(upEvent.clientX, upEvent.clientY);
                                                                                if (el && el.isContentEditable) {
                                                                                    let range: Range | null = null;

                                                                                    if (typeof document.caretRangeFromPoint === "function") {
                                                                                        range = document.caretRangeFromPoint(upEvent.clientX, upEvent.clientY);
                                                                                    } else if (typeof doc.caretPositionFromPoint === "function") {
                                                                                        const position = doc.caretPositionFromPoint(upEvent.clientX, upEvent.clientY);
                                                                                        if (position) {
                                                                                            range = document.createRange();
                                                                                            range.setStart(position.offsetNode, position.offset);
                                                                                            range.collapse(true);
                                                                                        }
                                                                                    }

                                                                                    const selection = window.getSelection();
                                                                                    if (range && selection) {
                                                                                        selection.removeAllRanges();
                                                                                        selection.addRange(range);
                                                                                    }
                                                                                }
                                                                            });

                                                                        }
                                                                    } else {
                                                                        // It's a drag + text selection — wait until browser finishes
                                                                        setTimeout(() => {
                                                                            handleSelect({
                                                                                id: row.id,
                                                                                key: row.key,
                                                                                data: appState.data,
                                                                                segmentFilters: appState.segmentFilters,
                                                                            });
                                                                        }, 0); // Let native selection finish
                                                                    }
                                                                }
                                                            };

                                                            document.addEventListener("mouseup", mouseUpHandler);
                                                        }}

                                                        onMouseOver={() => { setLock(row.isLocked) }}
                                                        onPaste={(e) => handlePasteText(e, row)}
                                                    >
                                                        <span className={classes.spanStyle}
                                                            style={getLanguageStyle(appState.selectedLanguage).direction == 'rtl' ? { display: 'contents' } : {}}
                                                            dangerouslySetInnerHTML={{
                                                                __html: renderTags(markXMLTagsTarget(convertImgToAlt(check_apply_lock(row, row?.target?.replace(/<meta[^>]+>/g, "")))), true),
                                                            }}
                                                        />
                                                    </TableCell>

                                                    <TableCell
                                                        contentEditable={appState.selectedService.isAssigned === 1 ? true : false}
                                                        suppressContentEditableWarning={true}
                                                        id={"info-cell" + row.id}
                                                        onContextMenu={(e: any) => {
                                                            if (selectedObj?.selectedSegments?.length <= 1) {
                                                                // appDispatch({
                                                                //     type: "SET_SELECTED",
                                                                //     payload: [row.id, row.key]
                                                                // });
                                                                handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });

                                                            }
                                                            handlePropagation();
                                                            setPreviusTarget(row.target);
                                                            if (appState.selectedService.isAssigned === 0) {
                                                                e.stopPropagation();
                                                                return;
                                                            }
                                                            e.stopPropagation();
                                                            e.preventDefault();
                                                            handleContextMenu(e);
                                                            handleFocusInfo(e, row);
                                                        }}
                                                        onKeyDown={(e: any) => preventInput(e)}
                                                        onMouseOver={() => { setLock(row.isLocked) }}
                                                        onClick={(e: any) => {
                                                            if (!e.ctrlKey) {
                                                                // appDispatch({
                                                                //     type: "SET_SELECTED",
                                                                //     payload: [row.id, row.key]
                                                                // });
                                                                handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });

                                                            }
                                                            handlePropagation();
                                                            setPreviusTarget(row.target);
                                                            handleFocusInfo(e, row);
                                                            multipleSelection(e, row);
                                                        }}
                                                        className={classes.hideCursor}
                                                    >
                                                        <Box className={classes.infoIcons} >
                                                            <LightTooltip placement="top" title={t('translationTable.askQuestion') as any} interactive>
                                                                <Icons.HelpOutlineRoundedIcon
                                                                    style={{ opacity: appState.selectedService.isAssigned === 0 ? 0.5 : 1, color: appState.segmentId.includes(row.id + "") ? '#3d80c3' : '' }}
                                                                    onClick={appState.selectedService.isAssigned === 0 ? undefined : (e) => {
                                                                        e.stopPropagation();
                                                                        // appDispatch({
                                                                        //     type: "SET_SELECTED",
                                                                        //     payload: [row.id, row.key]
                                                                        // });
                                                                        handleSelect({ id: row.id, key: row.key, data: appState.data, segmentFilters: appState.segmentFilters });

                                                                        handlePropagation();
                                                                        changeTab(row.id)
                                                                    }}
                                                                />
                                                            </LightTooltip>

                                                            {/*role !== "translator" &&*/}
                                                            {row?.errorReport?.TER &&
                                                                (Number(row?.errorReport?.TER) > 0 || Number(row?.errorReport?.editDistance) > 0) &&
                                                                <LightTooltip placement="top-start" title={getErrorReportTitle(row.errorReport)}>
                                                                    <AssessmentIcon />
                                                                </LightTooltip>
                                                            }

                                                            {getSegmentTitle(row.id) &&
                                                                <LightTooltipError placement="top-start" title={getSegmentTitle(row.id)}>
                                                                    <Icons.WarningIcon color="primary" />
                                                                </LightTooltipError>
                                                            }
                                                        </Box>

                                                    </TableCell>
                                                </TableRow > : ''}
                                                {/* {ind === (virtualizedData?.length - 1) && (
                                                    <div style={{ marginTop: 100 }} ></div>
                                                )} */}
                                            </React.Fragment>
                                        ))}
                                    </TableBody>
                                </Table>
                                <div style={{ marginTop: 120 }} />
                            </TableContainer>

                            {/*</Table>*/}
                        </div>
                    </div>
                </>}
        </div >
    );
};

export default React.memo(VirtualizedTable);
