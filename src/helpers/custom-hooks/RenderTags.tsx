
const TAG = {
    START_TAG_GLOBAL: /(\{([a-zA-Z\d]+):\})/ig,
    END_TAG_GLOBAL: /(\{:([a-zA-Z\d]+)\})/ig,
    EMPTY_GLOBAL: /(\{:([a-zA-Z\d]+):\})/ig,
    ANY_TAG: /(\{[a-zA-Z\d]+:\})|(\{:[a-zA-Z\d]+\})|(\{:[a-zA-Z\d]+:\})/i,
    ANY_TAG_GLOBAL: /(\{[a-zA-Z\d]+:\})|(\{:[a-zA-Z\d]+\})|(\{:[a-zA-Z\d]+:\})/ig,
    ANY_HTML_TAG_GLOBAL: /(<.+?>)/g,
    isStartTag: (code:string) => {
        return /^(\{([a-zA-Z\d]+):\})$/ig.test(code);
    },
    isEndTag: (code:string) => {
        return /^(\{:([a-zA-Z\d]+)\})$/ig.test(code);
    },
    isEmpty: (code:string) => {
        return /^(\{:([a-zA-Z\d]+):\})$/ig.test(code);
    },
    isTag: (code:string) => {
        return /^(\{[a-zA-Z\d]+:\})|(\{:[a-zA-Z\d]+\})|(\{:[a-zA-Z\d]+:\})$/ig.test(code);
    }
}

export const renderTags = (codeText:string) => {
    if (typeof codeText === "undefined") {
        return "";
    }
    if (codeText.length < 3) {
        return codeText;
    }

    var baseUrl = 'https://mebackendstage.marshub.com';
    if (codeText.indexOf('{') >= 0 && codeText.indexOf('}') >= 0) {
        codeText = codeText.replace(TAG.START_TAG_GLOBAL, "<img alt='$1' src="+baseUrl+"/tags-images/1?name=$2&type=1/>");
        codeText = codeText.replace(TAG.END_TAG_GLOBAL, "<img alt='$1' src="+baseUrl+"/tags-images/2?name=$2&type=2/>");
        codeText = codeText.replace(TAG.EMPTY_GLOBAL, "<img alt='$1' src="+baseUrl+"/tags-images/3?name=$2&type=3/>");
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

export default function useRenderTags(){

    return {
        renderTags: renderTags,
        TAG:TAG
    }

}