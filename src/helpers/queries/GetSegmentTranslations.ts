import { gql } from '@apollo/client';
const SEGMENT_TRANSLATIONS = gql`query GetSegmentTranslations($sourceSegmentId: String, $sourceText:String! , $tl:String!, $sl:String, $engines: [Engine]) {
    getSegmentTranslations(sourceSegmentId: $sourceSegmentId,sourceText: $sourceText, tl: $tl, sl: $sl, engines: $engines){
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
    qaReport{
        translation
        suggestedRevision
        errorCategory
        errorSeverity
    }
    
  }
  }`;



export default SEGMENT_TRANSLATIONS;

