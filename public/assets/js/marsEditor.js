/**
 * Created by PhpStorm.
 * User: Azam Alvi
 * Date: 10/18/2021
 * Time: 9:46 AM
 */
// import $ from 'jquery';

(function (window) {
        let undoStack = [];
        let redoStack = [];
        let isTrackChanges = false;
        let isTrackChangesEnable = false;
        let isConvertTagEnable = false;
        const undoLimit = 50;
        let lastEditorId = 1;
        let lastCursorPositionWitNode;
        let imgCount = 0;

        const editorArray = document.getElementsByClassName("editorjs");
        console.log('editorArray ==> ',editorArray);
        const parseTagBtn = document.getElementById('parseTagBtn');
        const TAG = {
            START_TAG_GLOBAL: /(\{([a-zA-Z\d]+):\})/ig,
            END_TAG_GLOBAL: /(\{:([a-zA-Z\d]+)\})/ig,
            EMPTY_GLOBAL: /(\{:([a-zA-Z\d]+):\})/ig,
            ANY_TAG: /(\{[a-zA-Z\d]+:\})|(\{:[a-zA-Z\d]+\})|(\{:[a-zA-Z\d]+:\})/i,
            ANY_TAG_GLOBAL: /(\{[a-zA-Z\d]+:\})|(\{:[a-zA-Z\d]+\})|(\{:[a-zA-Z\d]+:\})/ig,
            ANY_HTML_TAG_GLOBAL: /(<.+?>)/g,
            HAS_IMG_TAG: /(\{:([1-9]|1[0123])}|{([1-9]|1[0123]):}|{:([1-9]|1[0123]):})/,
            isStartTag: (code) => {
                return /^(\{([a-zA-Z\d]+):\})$/ig.test(code);
            },
            isEndTag: (code) => {
                return /^(\{:([a-zA-Z\d]+)\})$/ig.test(code);
            },
            isEmpty: (code) => {
                return /^(\{:([a-zA-Z\d]+):\})$/ig.test(code);
            },
            isTag: (code) => {
                return /^(\{[a-zA-Z\d]+:\})|(\{:[a-zA-Z\d]+\})|(\{:[a-zA-Z\d]+:\})$/ig.test(code);
            }
        }

        // this will make all the desired element to work with Edit
        makeEditableContent();

        function makeEditableContent() {
            for (let i = 0; i < editorArray.length; i++) {
                const editorObj = editorArray[i];
                editorObj.setAttribute("data-id", i + 1);
                editorObj.setAttribute("contenteditable", true);
                editorObj.addEventListener('input', (e) => {
                    addHistory(editorObj)
                });
                editorObj.addEventListener('click', selectImageOnClick);
                addHistory(editorObj);
            }
        }

        $('[contenteditable]').on('keydown', function (e) {
            if (e.keyCode == 9) {
                e.preventDefault();
                if (!isTrackChangesEnable) {
                    document.execCommand('insertHTML', false, '&#8195');
                } else {
                    const sel = window.getSelection();
                    const range = sel.getRangeAt(0);
                    let node = null;
                    if (sel.focusNode.parentElement.nodeName === 'INS') {
                        node = document.createTextNode('\u2003');
                    } else {
                        node = document.createElement('ins')
                        node.append(document.createTextNode('\u2003'));
                    }
                    range.insertNode(node);
                    range.setStartAfter(node);
                    range.setEndAfter(node);
                }
            }
        }).css('white-space', 'pre-wrap');

        function addHistory(editorNode) {

            // if Toggle Space is active then we first replace spaces/tabs
            if ($('#toggleSpace').hasClass('active')) {
                handleToggleOnInput(editorNode);

                console.log('public toglespace 2');
            }

            const id = editorNode.getAttribute('data-id');
            let html = editorNode.innerHTML;
            if (parseTagBtn.classList.contains('active') && !html.includes('<img alt="{')) {
                html = renderTags(html);
            }

            let pos = 0;
            if (window.getSelection().rangeCount > 0) {
                // pos = getCursorCurrentNodeWithPosition(editorNode);
                setLastCursorPosition(editorNode)
                pos = lastCursorPositionWitNode.position;
                // pos = getCaretCharacterOffsetWithin(editorNode);
            }

            const editorObj = {id, 'content': html, 'position': pos};

            const newUndoLimit = undoLimit + editorArray.length;
            if (undoStack.length > newUndoLimit - 1) {
                undoStack.shift();
            }

            undoStack.push(editorObj);
            redoStack = [];
            $('#redoBtn').attr('disabled', 'disabled').addClass('disableImg');
            if (undoStack.length > editorArray.length) {
                $('#undoBtn').removeAttr('disabled').removeClass('disableImg');
            }
        }

        function undo() {
            if (undoStack.length > editorArray.length) {
                const editorObj = undoStack.pop();
                redoStack.push(editorObj);
                printUndoStack(editorObj.id);
                setCursor(editorObj);

                $('#redoBtn').removeAttr('disabled').removeClass('disableImg');
                if (undoStack.length <= editorArray.length) {
                    $('#undoBtn').attr('disabled', 'disabled').addClass('disableImg');
                }
            } else {
                document.querySelector('[data-id="' + lastEditorId + '"]').focus();
            }
        }

        function redo() {
            if (redoStack.length > 0) {
                const editorObj = redoStack.pop();
                undoStack.push(editorObj);
                printUndoStack(editorObj.id);
                setCursor(editorObj);

                $('#undoBtn').removeAttr('disabled').removeClass('disableImg');
                if (!redoStack.length) {
                    $('#redoBtn').attr('disabled', 'disabled').addClass('disableImg');
                }
            } else {
                document.querySelector('[data-id="' + lastEditorId + '"]').focus();
            }
        }

        function printUndoStack(id) {
            let editorObj = null;
            for (let i = undoStack.length - 1; i >= 0; i--) {
                if (undoStack[i].id === id) {
                    editorObj = undoStack[i];
                    break;
                }
            }
            if (!editorObj) {
                editorObj = undoStack[undoStack.length - 1];
            }
            updateEditorContent(editorObj);
        }

        document.addEventListener('keydown', function (event) {
            if (event.ctrlKey) {
                switch (event.key.toLowerCase()) {
                    case 'z':
                        event.preventDefault();
                        undo();
                        break;
                    case 'y':
                        event.preventDefault();
                        redo();
                        break;
                    /*                    case 'b':
                                        case 'i':
                                        case 'u':
                                            displayFunctionCondition(event);
                                            break;*/
                }
            }
        });

        function displayFunctionCondition(event = false) {
            if (window.getSelection().rangeCount) {
                const selection = window.getSelection();
                // const selectedNode = selection.focusNode;
                const selectedText = selection.toString();
                // const parentNode = window.getSelection().getRangeAt(0).commonAncestorContainer.parentNode;
                // const ignoredNodes = ['SUP', 'SUB'];

                // selectedNode.nodeName !== '#text' || ignoredNodes.includes(parentNode.nodeName) ||
                if (hasImageTag(selectedText)) {
                    if (event) {
                        event.preventDefault();
                    }
                    return true;
                }
            }
            return false;
        }

        function hasImageTag(str) {
            if ((str.includes('{:') && str.includes(':}')) ||
                str.includes('{:') && str.includes('}') ||
                str.includes('{') && str.includes(':}')) {
                return true;
            }

            return false;
        }

        function updateEditorContent(editor) {
            document.querySelector('[data-id="' + editor.id + '"]').innerHTML = editor.content;
        }

        const copyToDelFragment = (node, fragment) => {
            //ä¿ç•™æ–‡æœ¬å’Œæ ‡ç­¾
            if (node.nodeName === '#text' || node.nodeName === 'IMG') {
                fragment.appendChild(node.cloneNode(true));
            }
            for (let cn of node.childNodes) {
                if (cn.nodeName === "DEL") {
                    for (let cn2 of cn.childNodes) {
                        copyToDelFragment(cn2, fragment);
                    }
                } else if (cn.nodeName === "INS") {
                    //remove
                } else if (cn.nodeName == '#text') {
                    // document.createTextNode()
                    fragment.appendChild(cn.cloneNode(true));
                } else {
                    fragment.appendChild(cn.cloneNode(true));
                }
            }
            merge(fragment);
            // console.log(node.textContent+" -> "+fragment.textContent)
        }

        const merge = (node) => {
            //http://localhost:8080/doc/20210203145124130254.tr-TR?mode=review
            //node.acceptNode
            //console.log("merge ä¹‹å‰: "+node.innerHTML);
            var preNode = null;
            var deleted = [];
            for (let cn of node.childNodes) {
                if (cn.nodeName === '#text' || cn.nodeName === "IMG") {
                    preNode = cn;
                    continue;
                }
                if (!cn.hasChildNodes()) {
                    // if ((cn.nodeName === "DEL"||cn.nodeName==="INS") && cn.textContent === '') {
                    //DEL å…ƒç´ ç›´æŽ¥åˆ é™¤
                    // cn.remove();//è¿™é‡Œç§»é™¤ä¼šå¯¼è‡´ç´¢å¼•å˜åŒ–
                    deleted.push(cn);
                    continue;
                }
                if (preNode && preNode.nodeType == Node.ELEMENT_NODE && preNode.nodeName === cn.nodeName) {
                    // ç›¸åŒå…ƒç´ åˆå¹¶
                    appendChildNodesTo(cn, preNode);
                    deleted.push(cn);
                    continue;
                }
                preNode = cn;
            }
            for (let element of deleted) {
                element.remove();
            }
        }

        const appendChildNodesTo = (from, node) => {
            for (let cn of from.childNodes) {
                node.appendChild(cn.cloneNode(true));
            }
        }

        function trackChanges(evt) {
            var selection = document.getSelection();
            if (selection.rangeCount == 0) {
                return;
            }
            var range = selection.getRangeAt(0);
            // will return parent tag of current cursor position
            var ptag = range.startContainer.parentElement.localName;

            var rangeContents = range.cloneContents();
            isTrackChanges = true;

            if (evt.inputType === 'insertParagraph' && !evt.data) {
                const br = document.createTextNode('\n');
                range.insertNode(br);
                range.setStartAfter(br);
                evt.preventDefault();
                return;
            }

            // delete code starts here
            if (evt.inputType === 'deleteContentForward' || evt.inputType === 'deleteContentBackward'
                || evt.inputType === 'deleteWordForward' || evt.inputType === 'deleteWordBackward'
                || evt.inputType === 'deleteByDrag' || evt.inputType === 'deleteByCut') {

                var range = document.getSelection().getRangeAt(0);
                // å¦‚æžœç”¨æˆ·æ²¡æœ‰é€‰æ‹©ä¸­å†…å®¹æ‰§è¡Œåˆ é™¤, åˆ™è®¾ç½®é€‰ä¸­
                var contents = range.cloneContents();
                if (!contents.hasChildNodes()) {
                    var tr = evt.getTargetRanges()[0];
                    // åœ¨DELæ ‡ç­¾å†…æ‰§è¡Œåˆ é™¤æ“ä½œ, åªç§»åŠ¨å…‰æ ‡
                    var nn = tr.endContainer.parentElement.nodeName;

                    // just move cursor if already deleted a character
                    if (nn === "DEL") {
                        if (evt.inputType.endsWith("Forward")) {
                            range.setStart(tr.endContainer, tr.endOffset);
                        } else if (evt.inputType.endsWith("Backward")) {
                            range.setEnd(tr.endContainer, tr.startOffset);
                        }
                        evt.preventDefault();
                        evt.stopPropagation();
                        return;
                    }

                    range.setStart(tr.startContainer, tr.startOffset);
                    range.setEnd(tr.endContainer, tr.endOffset);
                    // åœ¨INSæ ‡ç­¾å†…æ‰§è¡Œåˆ é™¤æ“ä½œ, ç›´æŽ¥åˆ é™¤å†…å®¹
                    if (nn === "INS") {
                        range.deleteContents();
                        evt.preventDefault();
                        evt.stopPropagation();

                        const editorObj = getCurrentEditorObj(range);
                        addHistory(editorObj);

                        return;
                    }
                }

                var fragment = range.extractContents();
                var mark = document.createElement("MARK");//ç”¨äºŽèŽ·å–å…‰æ ‡ä½ç½®å‰åŽå…ƒç´ 
                // todo: need to make single element only
                range.insertNode(mark);

                var delFragment = document.createDocumentFragment();
                copyToDelFragment(fragment, delFragment)

                // var prev = mark.previousSibling;
                // var next = mark.nextSibling;
                var currentElemnet = mark.parentElement;
                var inDelEl = mark.parentElement.nodeName === "DEL";
                var inInsEl = mark.parentElement.nodeName === "INS";
                let delOperation = false;

                if (evt.inputType.endsWith("Forward")) {//Delé”®
                    delOperation = 'previousSibling';
                    if (inDelEl) {
                        range.insertNode(delFragment);
                        range.setStartAfter(delFragment.lastChild);
                    } else if (inInsEl) {
                        range.selectNode(mark);
                    } else {
                        if (delFragment.hasChildNodes()) {//delFragment.textContent != ''
                            var del = document.createElement("del");
                            // del.setAttribute('contenteditable','false')
                            del.appendChild(delFragment);
                            range.insertNode(del);
                            range.setStartAfter(del);
                        }
                    }
                } else if (evt.inputType.endsWith("Backward")) {//Backé”®(åˆ é™¤å…‰æ ‡å·¦è¾¹çš„å†…å®¹)
                    delOperation = 'nextSibling';
                    if (inDelEl) {
                        // console.log("åˆ é™¤å·¦è¾¹çš„å…ƒç´ del")
                        range.insertNode(delFragment);
                        range.setStartBefore(currentElemnet.firstChild);
                        range.setEndBefore(currentElemnet.firstChild);
                    } else if (inInsEl) {
                        range.selectNode(mark);
                    } else {
                        if (delFragment.hasChildNodes()) {//delFragment.textContent != ''
                            var del = document.createElement("del");
                            // del.setAttribute('contenteditable','false')
                            del.appendChild(delFragment);
                            range.insertNode(del);
                            range.setStartBefore(del);
                            range.setEndBefore(del);
                        }
                    }
                } else {
                    // cut, drag
                    if (inDelEl) {
                        console.log("æ‹–æ‹½å…ƒç´ del")
                    } else {
                        if (delFragment.hasChildNodes()) {//delFragment.textContent != ''
                            const selectedNode = getSelectionNodeName();
                            // fix issue when delete mark also appends with Ins tag
                            if (selectedNode != 'INS') {
                                var del = document.createElement("del");
                                del.appendChild(delFragment);
                                range.insertNode(del);
                                range.setStartBefore(del);
                                range.setEndBefore(del);
                            }
                        }
                    }
                }
                // console.log("merge1");
                // var mp = mark.parentElement;
                mark.remove();
                // merge(mp);//TODO
                evt.preventDefault();
                evt.stopPropagation();
                if (delOperation) {
                    mergeTags(del, delOperation);
                }

                const editorObj = getCurrentEditorObj(range);
                addHistory(editorObj);

                return;
            }

            // insert tag code start here
            if (evt.inputType === 'insertText' || evt.inputType === 'insertFromPaste' || evt.inputType === 'insertFromDrop') {
                //insertCompositionText: Chinese input method, pinyin etc.
                let fragment = range.extractContents();
                let mark = document.createElement("MARK");//Used to get the elements before and after the cursor position
                range.insertNode(mark);
                if (mark.parentElement.nodeName === "DEL") {
                    range.setStartAfter(mark.parentElement);
                }

                //Delete selected text
                if (fragment.hasChildNodes()) {
                    range.setStartAfter(mark);
                    let delFragment = document.createDocumentFragment();
                    copyToDelFragment(fragment, delFragment);
                    if (delFragment.hasChildNodes()) {
                        const del = document.createElement("del");
                        del.appendChild(delFragment);
                        range.insertNode(del);
                        range.setStartAfter(mark);
                    }
                }
                //å‚è€ƒ: https://www.w3.org/TR/2016/WD-input-events-20161205/
                //å¦‚æžœæ‹–åŠ¨çš„æ˜¯å›¾ç‰‡ä¸”ä»…æœ‰å›¾ç‰‡(éžé€‰ä¸­çŠ¶æ€ä¸‹), textä¼šè¿”å›žå›¾ç‰‡é“¾æŽ¥, å¦åˆ™ä¼šè¿”å›žaltå±žæ€§ä¸­çš„å†…å®¹
                // var _data = evt.data || evt.dataTransfer.getData("text/plain");
                var _data = getEventData(evt);
                // å¦‚æžœåœ¨insé‡Œé¢, è¿™ç›´æŽ¥æ’å…¥æ–‡æœ¬
                if (mark.parentElement.nodeName === "INS") {
                    const tempFrag = document.createDocumentFragment();
                    for (let element of _data) {
                        tempFrag.append(element);
                    }
                    range.insertNode(tempFrag);
                } else {
                    var ins = document.createElement("ins");
                    for (let element of _data) {
                        ins.appendChild(element);
                    }
                    range.insertNode(ins);
                    range.selectNodeContents(ins);//æ›¿æ­»é¬¼
                }

                // range.selectNodeContents(ins);//å¦‚æžœæ˜¯insertTextäº‹ä»¶, é‚£ä¹ˆè¿™éƒ¨åˆ†ä¼šè¢«åˆ é™¤(äº‹ä»¶æ— æ³•å–æ¶ˆ), å¦‚æžœæ˜¯pasteäº‹ä»¶åˆ™å–æ¶ˆäº‹ä»¶è¡Œä¸º
                if (evt.inputType === 'insertFromDrop' || evt.inputType === 'insertFromPaste') {
                    //TODO: bug å¦‚æžœå–æ¶ˆé»˜è®¤è¡Œä¸º, å›¾ç‰‡å°±ä¸ä¼šè‡ªåŠ¨å¤„ç†; å¦‚æžœä¸å–æ¶ˆå°±æ²¡æ³•ç»™æ–°çš„æ–‡æœ¬åŠ ä¸Šinsæ ‡ç­¾
                    evt.preventDefault();
                    selection.empty();
                    range.selectNodeContents(this);
                    range.collapse(false);
                    range.setStartAfter(mark);
                    range.setEndBefore(mark);
                    selection.addRange(range);

                    // fix bug that add history not working for paste event
                    if (evt.inputType === 'insertFromPaste') {
                        const editorObj = getCurrentEditorObj(range);
                        addHistory(editorObj);
                    }
                }
                // merge(mark.parentElement);//TODO
                mark.remove();
                return;
            }

            // chines input method. Need to debug and fix
            if (evt.inputType === 'insertCompositionText') {//æ¯è¾“å…¥ä¸€ä¸ªå­—ç¬¦ä¼šå¯¼è‡´rangeé€‰æ‹©çš„å†…å®¹æ”¹å˜
                if (ptag === 'ins') {
                    // fixbug: CAT-276
                    // è¿™é‡Œç›´æŽ¥è¿”å›ž, äº¤ç»™æµè§ˆå™¨å¤„ç†, ä¸éœ€è¦è‡ªå·±å¤„ç†ä¸­æ–‡è¾“å…¥æ³•çš„é—®é¢˜
                    return;
                }
                if (rangeContents.firstChild) {
                    var contents = range.cloneContents();
                    range.deleteContents();
                    if (ptag !== 'del' && ptag !== 'ins') {
                        var del = document.createElement("del");
                        // del.setAttribute('contenteditable','false')
                        del.appendChild(contents);
                        // console.log(del.outerHTML)
                        range.insertNode(del);
                        range.setStartAfter(del);
                        range.setEndAfter(del);
                    }
                }
                if (evt.data) {//å¦‚æžœæœ‰æ•°æ®: è¾“å…¥çš„å†…å®¹ä¸èƒ½å†delé‡Œé¢
                    //é‡ç‚¹: åˆ é™¤æŽ‰å°¾éƒ¨evt.data-1ä¸ªå­—ç¬¦
                    var delCount = evt.data.length - 1;
                    if (delCount > 0) {
                        var len = range.startContainer.textContent.length;
                        if (len > delCount) {
                            range.setStart(range.startContainer, len - delCount);
                            range.setStart(range.startContainer, len);
                            range.deleteContents();
                        }
                    }

                    if (ptag === 'del') {//å¦‚æžœå…‰æ ‡åœ¨delé‡Œé¢, åˆ™å…ˆç§»åˆ°å¤–é¢åŽ»
                        range.selectNode(range.startContainer.parentElement.nextSibling)
                    }
                    var ins = document.createElement("ins");
                    ins.innerText = evt.data;//æ’¤é”€æ—¶ä¼šæ˜¾ç¤º
                    range.insertNode(ins);
                    range.selectNodeContents(ins);//æ›¿æ­»é¬¼
                }
            }
        }

        function handleTrackChanges(e) {
            const nodeName = getSelectionNodeName();

            if ((e.inputType.includes('insert') && !e.inputType.includes('insertParagraph')) &&
                (nodeName === "INS" || nodeName === "DEL" || nodeName === "IMG")) {
                e.preventDefault();
                const span = document.createElement('span');
                const data = getEventData(e);
                for (const elements of data) {
                    span.appendChild(elements);
                }
                const range = window.getSelection().getRangeAt(0);
                range.deleteContents();
                range.insertNode(span);
                range.setStartAfter(span);

                const editorObj = getCurrentEditorObj(range);
                addHistory(editorObj);
            }
        }

        function getSelectionNodeName() {
            let nodeName = window.getSelection().focusNode.nodeName;
            if (nodeName !== 'DEL' && nodeName !== 'INS') {
                if (nodeName === 'DIV' || nodeName === '#text') {
                    nodeName = window.getSelection().focusNode.parentElement.nodeName;
                } else {
                    const htmlContent = getSelectionHtml();
                    if (htmlContent.includes('<img')) {
                        nodeName = 'IMG'
                    }
                }
            }

            return nodeName
        }

        function getEventData(evt) {
            let data = [];
            if (evt.data) {
                data.push(document.createTextNode(evt.data));
            } else { //on copy operation
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = evt.dataTransfer.getData('text/html');

                // this is because when we copy and paste from Notepad then 'text/html' returns empty content
                if (!tempDiv.innerHTML) {
                    tempDiv.innerHTML = evt.dataTransfer.getData("text/plain");
                }
                for (const child of tempDiv.childNodes) {
                    if (child.nodeName !== 'DEL') {
                        if (child.nodeName === '#text' || child.nodeName === 'SPAN') {
                            data.push(document.createTextNode(child.textContent));
                        } else {
                            data.push(child);
                        }
                    }
                }
            }
            return data;
        }

        function getCurrentEditorObj(range) {
            let editorNode = range.commonAncestorContainer;
            while (editorNode.nodeName !== 'DIV') {
                editorNode = editorNode.parentNode;
            }
            return editorNode
        }

        //which sibling can only contains nextSibling|previousSibling
        function getSibling(node, whichSibling) {
            if (node) {
                let sibling = node[whichSibling];
                while (sibling != null && sibling.nodeName === '#text' && sibling.nodeValue === '') {
                    sibling = sibling[whichSibling];
                }
                return sibling;
            }

            return false;
        }

        //whichSibling includes nextSibling or previousSibling
        function mergeTags(node, whichSibling) {
            let sibling = getSibling(node, whichSibling);
            if (sibling) {
                if (node.nodeName === sibling.nodeName) {
                    while (sibling.childNodes.length) {
                        if (whichSibling[0] === 'n') {
                            node.appendChild(sibling.firstChild);
                        } else {
                            node.insertBefore(sibling.lastChild, node.firstChild);
                        }
                    }
                    node.parentNode.removeChild(sibling);
                }
            }
        }

        function selectImageOnClick(e) {
            if (e.target.tagName.toLowerCase() === "img") {
                const selection = window.getSelection();
                selection.empty();
                const range = document.createRange();
                range.selectNode(e.target);
                selection.addRange(range);
            }
        }

        function renderTags(codeText) {
            if (typeof codeText === "undefined") {
                return "";
            }
            if (codeText.length < 3) {
                return codeText;
            }
            if (codeText.indexOf('{') >= 0 && codeText.indexOf('}') >= 0) {
                codeText = codeText.replace(TAG.START_TAG_GLOBAL, "<img alt='$1' class='image_" + imgCount + "' src='assets/images/tags/name=$2&type=1.png'/>");
                codeText = codeText.replace(TAG.END_TAG_GLOBAL, "<img alt='$1' class='image_" + imgCount + "' src='assets/images/tags/name=$2&type=2.png'/>");
                codeText = codeText.replace(TAG.EMPTY_GLOBAL, "<img alt='$1' class='image_" + imgCount + "' src='assets/images/tags/name=$2&type=3.png'/>");
            }
            if (codeText.indexOf('del:') >= 0) {
                codeText = codeText.replace(/\[del:]/g, "<del contenteditable='false'>").replace(/\[:del]/g, "</del>");
            }
            if (codeText.indexOf('ins:') >= 0) {
                codeText = codeText.replace(/\[ins:]/g, "<ins>").replace(/\[:ins]/g, "</ins>");
            }
            if (codeText.indexOf('em:') >= 0) {
                codeText = codeText.replace(/\[em:]/g, "<em>").replace(/\[:em]/g, "</em>");
            }
            if (codeText.indexOf('code:') >= 0) {
                codeText = codeText.replace(/\[code:]/g, "<code>").replace(/\[:code]/g, "</code>");
            }
            return codeText;
        }

        function toggleTrackChanges(isEnable) {
            const editorArray = document.getElementsByClassName("editorjs");
            for (let i = 0; i < editorArray.length; i++) {
                const editorObj = editorArray[i];
                if (isEnable) {
                    editorObj.addEventListener('beforeinput', trackChanges);
                    editorObj.removeEventListener('beforeinput', handleTrackChanges);
                } else {
                    editorObj.addEventListener('beforeinput', handleTrackChanges);
                    editorObj.removeEventListener('beforeinput', trackChanges);
                }
            }
        }

        $('#changeTrackBtn').on('click', function () {
            // document.getElementById('changeTrackBtn').onclick = function () {
            this.classList.toggle('active');
            if (this.matches('.active')) {
                isTrackChangesEnable = true;
                toggleTrackChanges(true);
                $('#convertTagBtn').attr('disabled', 'disabled');
            } else {
                isTrackChangesEnable = false;
                toggleTrackChanges(false);
                $('#convertTagBtn').removeAttr('disabled');
            }
        });

        function parseTags() {
            for (let i = 0; i < editorArray.length; i++) {
                const editorObj = editorArray[i];
                parseSingleEditorContent(editorObj);
            }
        }

        function parseSingleEditorContent(editorObj) {
            const id = editorObj.getAttribute('data-id');
            const html = renderTags(editorObj.innerHTML);
            updateEditorContent({'id': id, 'content': html});
        }

        parseTagBtn.addEventListener('click', function () {
            document.getElementById('convertTagBtn').classList.remove('active');
            if (!this.classList.contains('active')) {
                parseTags();
                this.classList.add('active');
                isConvertTagEnable = false;
                $('#changeTrackBtn').removeAttr('disabled');
            }
        });

        parseTags();

        function changeEditorFontSize(value, unit) {
            for (let i = 0; i < editorArray.length; i++) {
                editorArray[i].style.fontSize = value + unit;
            }
        }

        $('#fontValue').on('change', function () {
            if (this.value < 8) {
                alert("Minimum Font size should be 8");
                this.value = "8";
            } else if (this.value > 36) {
                alert("Maximum Font size should be 36");
                this.value = "36";
            }
            changeEditorFontSize(this.value, "px");
        });

        function tagToText() {
            for (let i = 0; i < editorArray.length; i++) {
                const editorObj = editorArray[i];
                showSingleFieldSourceText(editorObj);
            }
        }

        function showSingleFieldSourceText(node) {
            node.querySelectorAll('img').forEach(img => img.outerHTML = img.getAttribute('alt'));
            node.querySelectorAll('ins').forEach(ins => ins.outerHTML = `[ins:]${ins.innerHTML}[:ins]`);
            node.querySelectorAll('del').forEach(del => del.outerHTML = `[del:]${del.innerHTML}[:del]`);
        }
        $('#convertTagBtn').on('click', function () {
            document.getElementById('parseTagBtn').classList.remove('active');
            alert('convertTagBtn');
            if (!this.classList.contains('active')) {
                tagToText();
                this.classList.add('active');
                isConvertTagEnable = true;
                $('#changeTrackBtn').attr('disabled', 'disabled');
            }
        });
        let showSpaces = false;
        $('#toggleSpace').on('click', function () {
            console.log('public toglespace ');
            $(this).toggleClass('active');
            tagToText();
            for (let editorObj of editorArray) {
                let html = editorObj.innerHTML;
                if (!showSpaces) {
                    html = replaceToggleTags(html);
                } else {
                    html = html.replaceAll("\u2192", '\u2003');
                    html = html.replaceAll("\u2022", ' ');
                }

                editorObj.innerHTML = html;
            }
            if (!document.getElementById("convertTagBtn").classList.contains('active')) {
                parseTags();
            }
            showSpaces = !showSpaces;

            if (lastCursorPositionWitNode) {
                lastCursorPositionWitNode.node.focus();
                setCaretPosition(lastCursorPositionWitNode.node, lastCursorPositionWitNode.position);
            }
        });

        function replaceToggleTags(html) {
            // html = html.replaceAll(/\r?\n|\r/g, '&#13;'); // for line break
            html = html.replaceAll(/\r?\n|\r/g, '<br/>'); // for line break
            html = html.replaceAll(/\t|\u2003/g, "\u2192").replaceAll(/\s/g, "\u2022"); // for tab and space
            // html = html.replaceAll(/\u2003/g, "\u2192").replaceAll(/\s/g, "\u2022"); // for tab and space

            return html;
        }

        $('#acceptChanges').on('click', function () {
            if (isTrackChanges && window.confirm("Are you sure you want to accept changes?")) {

                // check if user has selected some text then we accept only those changes
                const hasSelection = (window.getSelection().type === 'Range');
                if (hasSelection) {
                    const range = window.getSelection().getRangeAt(0);
                    // todo: need to loop on selection until we find "INS, DEL, DIV" to get NodeName
                    const nodeName = getSelectionNodeName();

                    if (nodeName === 'DEL') {
                        range.deleteContents();
                    }
                    // else if (nodeName === 'INS') {
                    else {
                        let htmlTxt = getSelectionHtml();
                        let node = document.createElement('span');
                        node.innerHTML = htmlTxt;
                        range.deleteContents();
                        range.insertNode(node);
                    }

                    window.getSelection().removeAllRanges();

                    return;
                }

                for (let editorObj of editorArray) {
                    editorObj.querySelectorAll('ins').forEach(ins => ins.replaceWith(...ins.childNodes));
                    editorObj.querySelectorAll('del').forEach(del => {
                        let textNode = document.createTextNode('');
                        for (let node of del.childNodes) {
                            if (node.nodeName === 'SPAN') {
                                textNode.appendData(node.textContent);
                            }
                        }
                        del.replaceWith(textNode);
                    });
                }
                isTrackChanges = false;
            }
        });

        $('#rejectChanges').on('click', function () {
            if (isTrackChanges && window.confirm("Are you sure you want to reject changes?")) {
                // check if user has selected some text then we reject only those changes
                const hasSelection = (window.getSelection().type === 'Range');
                if (hasSelection) {
                    const range = window.getSelection().getRangeAt(0);
                    const nodeName = getSelectionNodeName();
                    if (nodeName === 'DEL') {
                        let htmlTxt = getSelectionHtml();
                        let node = document.createElement('span');
                        node.innerHTML = htmlTxt;
                        range.deleteContents();
                        range.insertNode(node);
                    } else {
                        range.deleteContents();
                    }
                    window.getSelection().removeAllRanges();
                    return;
                }

                let editorObj;
                for (let editorObj of editorArray) {
                    editorObj.querySelectorAll('del').forEach(del => del.replaceWith(...del.childNodes));
                    editorObj.querySelectorAll('ins').forEach(ins => {
                        let textNode = document.createTextNode('');
                        for (let node of ins.childNodes) {
                            if (node.nodeName === 'SPAN') {
                                textNode.appendData(node.textContent);
                            }
                        }
                        ins.replaceWith(textNode);
                    });
                }
                isTrackChanges = false;
            }
        });

        $('#selectLang').on('change', function () {
            for (let editorObj of editorArray) {
                editorObj.classList.remove('rtl');
                editorObj.classList.remove('ltr');
                let direction = this.options[this.selectedIndex].getAttribute('data-direction');
                editorObj.classList.add(direction);
            }
        });

        $('#undoBtn').on('click', function () {
            document.dispatchEvent(new KeyboardEvent('keydown', {'key': 'z', 'ctrlKey': true}));
        });

        $('#redoBtn').on('click', function () {
            document.dispatchEvent(new KeyboardEvent('keydown', {'key': 'y', 'ctrlKey': true}));
        });

        $('.textEffect').click(function (e) {
            /*let parentNode = '';
            const el = ['SUP', 'SUB'];
            if (document.getSelection().focusNode) {
                parentNode = document.getSelection().focusNode.parentElement.nodeName;
            }
            // if parent is 'SUB or SUP' then no need to use bold,italic etc
            if (!el.includes(parentNode)) {
                if (!displayFunctionCondition(e)) {
                    document.execCommand($(this).val());
                }
            }*/

            // check if no image tag selected then we can perform this action
            if (!isImageTagSelected()) {
                document.execCommand($(this).val());
            }
        });

        function isImageTagSelected() {
            if (window.getSelection().rangeCount) {
                const selectedText = getSelectionHtml();
                if (hasImageTag(selectedText)) {
                    return true;
                }
            }

            return false;
        }

        $('#underlineBtn').click(function () {
            // check if image tag selected then no need to perform this action
            if (isImageTagSelected()) {
                return;
            }
            const parentNode = window.getSelection().focusNode.parentNode.nodeName;
            if (parentNode === 'INS') {
                const range = window.getSelection().getRangeAt(0);
                const node = document.createElement('u');
                node.appendChild(range.extractContents());
                range.insertNode(node);
            } else {
                document.execCommand('underline');
            }
        });

        // paste event
        $(document).on('paste', '[contenteditable]', function (e) {
            if (!isTrackChangesEnable && !isPasteWithTag) {
                e.preventDefault();
                let content;
                if (window.clipboardData) {
                    content = window.clipboardData.getData('Text');
                    if (window.getSelection) {
                        var selObj = window.getSelection();
                        var selRange = selObj.getRangeAt(0);
                        selRange.deleteContents();
                        // selRange.insertNode(document.createTextNode(content));
                    }
                } else if (e.originalEvent.clipboardData) {
                    // content = (e.originalEvent || e).clipboardData.getData('text/html');
                    // if (!content) {
                    content = (e.originalEvent || e).clipboardData.getData('text/plain');
                    if (!isConvertTagEnable && hasImageTag(content)) {
                        content = renderTags(content);
                    }
                    // }
                }

                // content = cleanText((e.originalEvent || e).clipboardData.getData('text/plain'));
                // content = cleanText( content )
                document.execCommand('insertHTML', false, content);
                // document.execCommand('insertText', false, content);
            }
        });

        let isPasteWithTag = false;
        $('#pasteWithTag').click(function () {
            if ($(this).hasClass('active')) {
                isPasteWithTag = false;
                $(this).removeClass('active');
            } else {
                isPasteWithTag = true;
                $(this).addClass('active');
            }
        });

        // copy event
        document.addEventListener('copy', function (e) {
            let content = getSelectionHtml().replace(/<del.*?>.*?<\/del>/ig, '');
            content = content.replace('&amp;', '&');

            if (!isTrackChangesEnable) {
                let html = document.createElement('div');
                html.innerHTML = content;
                content = '';
                for (let node of html.childNodes) {
                    if (node.nodeName === '#text') {
                        content += node.nodeValue;
                    } else if (node.nodeName === 'IMG') {
                        content += node.alt;
                    } else {
                        content += node.outerHTML;
                    }
                }
            }

            e.clipboardData.setData('text/plain', content);
            e.clipboardData.setData('text/html', content);
            // e.clipboardData.setData('text/plain', content);
            // e.clipboardData.setData('text/html', content);
            e.preventDefault();
        });

        function getSelectionHtml() {
            const parentNode = window.getSelection().focusNode.parentElement;
            const range = window.getSelection().getRangeAt(0);
            const selectedTxt = range.cloneContents();

            // if user selected text does not contain any tag then we simply rap it to it's parent element tag
            let hasTag = false;
            for (let i of selectedTxt.childNodes) {
                if (i.nodeName !== "#text") {
                    hasTag = true;
                    break;
                }
            }

            if (!hasTag && parentNode.nodeName !== 'BODY' && parentNode.nodeName !== 'DIV') {
                const node = document.createElement(parentNode.nodeName.toLowerCase());
                node.appendChild(selectedTxt);
                return node.outerHTML;
            } else {
                const node = document.createElement('div');
                node.appendChild(selectedTxt);
                return node.innerHTML;
            }
        }

        // todo: need to remove
        function getCursorCurrentNodeWithPosition(node) {
            var range = window.getSelection().getRangeAt(0);
            var treeWalker = document.createTreeWalker(
                node,
                NodeFilter.ELEMENT_NODE,
                function (node) {
                    var nodeRange = document.createRange();
                    nodeRange.selectNodeContents(node);
                    return nodeRange.compareBoundaryPoints(Range.END_TO_END, range) < 1 ?
                        NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
                },
                false
            );

            let nodePosition = 0;
            if (range.startContainer.nodeType == 3) {
                nodePosition += range.startOffset;
            }
            let currentNodeNo = 0;
            while (treeWalker.nextNode()) {
                if (range.startContainer != treeWalker.currentNode) {
                    currentNodeNo++;
                }
            }

            nodePosition = getCaretCharacterOffsetWithin(node);

            return {'currentNodeNo': currentNodeNo, 'nodePosition': nodePosition};
        }

        // this will set cursor position
        function setCursor(editorObj) {
            let editorId1 = undoStack[undoStack.length - 1].id;
            let pos1 = undoStack[undoStack.length - 1].position;
            editorObj = document.querySelector('[data-id="' + editorId1 + '"]');
            setCaretPosition(editorObj, pos1);
            return;

            // todo: need to remove below logic if not use able

            let editorId = undoStack[undoStack.length - 1].id;
            let pos = undoStack[undoStack.length - 1].position.nodePosition;

            if (!pos) {
                editorId = editorObj.id;
                pos = editorObj.position.nodePosition
            }

            editorObj = document.querySelector('[data-id="' + editorId + '"]');
            let node = editorObj.childNodes[undoStack[undoStack.length - 1].position.currentNodeNo];

            lastEditorId = editorId;

            // Creates range object
            var setpos = document.createRange();

            // Creates object for selection
            var set = window.getSelection();

            // let node = tag.childNodes[editorObj.position.currentNodeNo];
            // let pos = editorObj.position.nodePosition - 1;
            if (pos === -1) {
                pos = 0;
            }

            // let node = tag.childNodes[0];
            if (!node) {
                // node = '';
                setCursorToEndOfContent(editorObj);
                return;
            }

            // while (node.hasChildNodes()) {
            //    node = node.lastChild;
            // }

            // Set start position of range
            setpos.setStart(node, pos);

            // Collapse range within its boundary points
            // Returns boolean
            setpos.collapse(true);

            // Remove all ranges set
            set.removeAllRanges();

            // Add range with respect to range object.
            set.addRange(setpos);

            // Set cursor on focus
            editorObj.focus();
        }

        // this function will move cursor to the end of content
        function setCursorToEndOfContent(el) {
            // const el = document.querySelector('[data-id="' + editorObj.id + '"]');
            const selection = window.getSelection();
            const range = document.createRange();
            selection.removeAllRanges();
            range.selectNodeContents(el);
            range.collapse(false);
            selection.addRange(range);
            el.focus();
        }

        function setCaretPosition(el, pos) {
            // Loop through all child nodes
            for (let node of el.childNodes) {
                if (node.nodeType == 3) { // we have a text node
                    if (node.length >= pos) {
                        // finally add our range
                        var range = document.createRange(),
                            sel = window.getSelection();
                        range.setStart(node, pos);
                        range.collapse(true);
                        sel.removeAllRanges();
                        sel.addRange(range);
                        return -1; // we are done
                    } else {
                        pos -= node.length;
                    }
                } else {
                    pos = setCaretPosition(node, pos);
                    if (pos == -1) {
                        return -1; // no need to finish the for loop
                    }
                }
            }
            return pos; // needed because of recursion stuff
        }

        function getCaretCharacterOffsetWithin(element) {
            var caretOffset = 0;
            var doc = element.ownerDocument || element.document;
            var win = doc.defaultView || doc.parentWindow;
            var sel;
            if (typeof win.getSelection != "undefined") {
                sel = win.getSelection();
                if (sel.rangeCount > 0) {
                    var range = win.getSelection().getRangeAt(0);
                    var preCaretRange = range.cloneRange();
                    preCaretRange.selectNodeContents(element);
                    preCaretRange.setEnd(range.endContainer, range.endOffset);
                    caretOffset = preCaretRange.toString().length;
                }
            } else if ((sel = doc.selection) && sel.type != "Control") {
                var textRange = sel.createRange();
                var preCaretTextRange = doc.body.createTextRange();
                preCaretTextRange.moveToElementText(element);
                preCaretTextRange.setEndPoint("EndToEnd", textRange);
                caretOffset = preCaretTextRange.text.length;
            }

            return caretOffset;
        }

        function handleToggleOnInput(editorNode) {
            /* first we store current cursor position so that we can set it again
               because when we set innerHTML then cursor position changed to beginning
             */
            setLastCursorPosition(editorNode);
            // lastCursorPosition = getCaretCharacterOffsetWithin(editorNode);

            editorNode.querySelectorAll('img').forEach(img => {
                img.outerHTML = img.getAttribute('alt');
            });

            editorNode.innerHTML = replaceToggleTags(editorNode.innerHTML);

            parseSingleEditorContent(editorNode);
            setCaretPosition(editorNode, lastCursorPositionWitNode.position);
        }

        $('.editorjs').on('click', function () {
            const node = $(this)[0];
            setLastCursorPosition(node);
        });

        function setLastCursorPosition(node) {
            lastCursorPositionWitNode = {
                'node': node,
                'position': getCaretCharacterOffsetWithin(node)
            };
        }

        // keyup
        $('.editorjs').on('keyup', function () {
            const editorObj = $(this)[0];
            const value = editorObj.innerText;

            if (!isConvertTagEnable && TAG.HAS_IMG_TAG.test(value)) {
                imgCount++;
                showSingleFieldSourceText(editorObj);
                $('img').removeAttr('class');
                parseSingleEditorContent(editorObj);
                // setCaretPosition(lastCursorPositionWitNode.node, 3);
                setCursorForImage(imgCount);
            }
        });

        function setCursorForImage(i) {
            var el = document.getElementsByClassName("image_" + i)[0];
            var range = document.createRange();
            var sel = window.getSelection();
            range.setStartAfter(el);
            range.collapse(true);
            sel.removeAllRanges();
            sel.addRange(range);
        }


        /*$('#pastePlain').click(function (e) {
            // document.execCommand('paste');
            document.dispatchEvent(new KeyboardEvent('keydown', {'key': 'V', 'ctrlKey': true}));
            // console.log(e.originalEvent)
            // console.log(e.clipboardData.getData('text/plain'))
        });*/
    }
)
(window);