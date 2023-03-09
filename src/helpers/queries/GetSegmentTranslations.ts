import { gql } from '@apollo/client';
const SEGMENT_TRANSLATIONS = gql`query GetSegmentTranslations($sourceText:String! , $tl:String!, $sl:String, $engines: [Engine]) {
    getSegmentTranslations(sourceText: $sourceText, tl: $tl, sl: $sl, engines: $engines){
    machineTranslation{
        sourceText
        translatedText
        matchRate
        engine
    }
    tMTranslation{
        
            sourceText
            translatedText
            matchRate
       
            from
            contributor
            lastModified
        
    }
    tBTranslation{
      
            sourceText
            translatedText
            matchRate
      
            from
            contributor
            lastModified
    }
  }
  }`;



export default SEGMENT_TRANSLATIONS;

