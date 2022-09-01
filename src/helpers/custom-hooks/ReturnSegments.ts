import { useMutation } from "@apollo/client";
import FILE_SEGMENTS from "../mutations/getFileSegments";

const GetSegments=(data1:any)=>{
    const [GetFileSegments, { data , loading}] = useMutation(FILE_SEGMENTS, {errorPolicy: 'all'});
    if(data1){
      let projectDetailById=data1?.id;
      let file1= data1?.files[0]?data1.files[0]:undefined;
      if(file1){
          // projectId:number | string,id:number | string, filename:string,uri:string
          if(projectDetailById && file1?.id && file1?.filename && file1?.url){
              GetFileSegments({ variables: { projectId: projectDetailById,fileId:file1.id,uri:file1.url,filename:file1.filename }} );
             // FILE_SEGMENTS(projectDetailById,file1.id,file1.filename,file1.url);
          }
      
      }
     }

   return {data2:data,loading2:loading}

}

export default GetSegments;