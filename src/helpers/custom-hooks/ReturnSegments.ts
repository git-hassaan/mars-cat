import { useMutation } from "@apollo/client";
import FILE_SEGMENTS from "../mutations/getFileSegments";

const GetSegments = (data1: any) => {
    const [GetFileSegments, { data }] = useMutation(FILE_SEGMENTS, { errorPolicy: 'all' });

    let projectDetailById = data1?.id;
    let file1 = data1?.files[0];
    if (file1) {
        // console.log('id: ',file1?.id,' file1.url: ',file1?.url,' filename: ',file1?.filename,' projectDetailById: ',projectDetailById)
        if (projectDetailById && file1?.id && file1?.filename && file1?.url) {
            GetFileSegments({ variables: { projectId: projectDetailById, fileId: file1.id, uri: file1.url, filename: file1.filename } });
        }
    }

    return data;
}

export default GetSegments;