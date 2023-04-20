import { gql } from '@apollo/client';

const REPLACE_SEGMENT_TRANSLATION = gql`
mutation ReplaceSegmentTranslation($projectId: String!, $fileId: Int!, $isReplaceAll: Boolean!, $caseSensitive: Boolean!, $find: String!, $replace: String!) {
  replaceSegmentTranslation(data: {
    projectId: $projectId,
    fileId: $fileId,
    isReplaceAll: $isReplaceAll,
    caseSensitive: $caseSensitive,
    find: $find,
    replace: $replace
  }) {
    status
    data{
        segmentId
        translatedText
    }
  }
}
`;

export default REPLACE_SEGMENT_TRANSLATION;