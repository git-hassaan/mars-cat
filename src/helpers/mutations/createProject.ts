import { gql } from '@apollo/client';

const CREATE_PROJECT = gql`mutation {
    createProjectCallback(project: {
      name: "test",
      sl: "en-US",
      tl: ["ar-SA","zh-CN"],
      tmId: 0,
      tbId: 0,
      callbackUrl: "sdsd",
      files: [{
          filename: "sample-filetesting1.docx"
          url: "https://s3.amazonaws.com/crm-redmine-backups/project_files/0001/60/538fd1d68c65012256326ea932f422fc45224916.docx",
      }],
      workflow: ["translation","proofreading"],
      createdByEmail: "test77887@mailinator.com",
      resources: [{
        email: "hamid.ali@ccjk.com",
        service: "translation"
      }]
    }) {
      id
    }
  }`;