
import { gql } from '@apollo/client';

const GET_COMMENTS = gql`query GetComments($projectId:String!,$fileId:Int!,$tl:String!,$start: Int, $end: Int) {
    getComments(projectId: $projectId, fileId: $fileId, tl: $tl, start: $start, end: $end){
        id
        comment
    }
}`;
export default GET_COMMENTS;
