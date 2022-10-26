import { gql } from '@apollo/client';
const SEGMENT_TRANSLATIONS = gql`query GetSegmentTranslations($sourceText:String! , $tl:String!) {
    getSegmentTranslations(sourceText: $sourceText, tl: $tl){
    machineTranslation{
        sourceText
        translatedText
        matchRate
    }
    tMTranslation{
        translation{
            sourceText
            translatedText
            matchRate
        }
        meta{
            from
            contributor
            lastModified
        }
    }
    tBTranslation{
        translation{
            sourceText
            translatedText
            matchRate
        }
        meta{
            from
            contributor
            lastModified
        }
    }
  }
  }`;



export default SEGMENT_TRANSLATIONS;

