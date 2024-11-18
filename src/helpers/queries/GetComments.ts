
import { gql } from '@apollo/client';

const GET_COMMENTS = gql`query GetComments($projectId:String!, $fileId:Int!, $tl:String!, $start: Float, $end: Float, $id: Int) {
    getComments(projectId: $projectId, fileId: $fileId, tl: $tl, start: $start, end: $end, id: $id){
        id
        key
        comment
        sourceText
    }
}`;
export default GET_COMMENTS;
