
import { gql } from '@apollo/client';

const GET_FILE_PROGRESS = gql`query GetFileProgress($projectId:String!,$fileId:Int!,$tl:String!) {
    getFileProgress(projectId: $projectId, fileId: $fileId, tl: $tl){
        totalSegments
        totalTranslated
        totalReviewed
        percentTranslated
        percentReviewed
    }
}`;
export default GET_FILE_PROGRESS;








