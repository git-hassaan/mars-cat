
import { gql } from '@apollo/client';

const GET_FILE_PROGRESS = gql`query GetFileProgress($projectId:String!,$fileId:Int!,$tl:String!,$start: Int, $end: Int, $fromEditor: Int, $state: String) {
    getFileProgress(projectId: $projectId, fileId: $fileId, tl: $tl, start: $start, end: $end, fromEditor: $fromEditor, state: $state){
        totalSegments
        totalTranslated
        totalReviewed
        percentTranslated
        percentReviewed
        totalSegmentsOriginal
        tmProgress
        totalLockedNotconfirmed
    }
}`;
export default GET_FILE_PROGRESS;








