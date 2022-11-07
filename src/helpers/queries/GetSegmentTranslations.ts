import { gql } from '@apollo/client';
const SEGMENT_TRANSLATIONS = gql`query GetSegmentTranslations($sourceText:String! , $tl:String!) {
    getSegmentTranslations(sourceText: $sourceText, tl: $tl){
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

