import { gql } from '@apollo/client';
const SEGMENT_HISTORY = gql`query GetSegmentHistory($tSegmentId:Int!) {
     getSegmentHistory(tSegmentId: $tSegmentId){
    translation
    state
    user
    date
  }
  }`;



export default SEGMENT_HISTORY;

