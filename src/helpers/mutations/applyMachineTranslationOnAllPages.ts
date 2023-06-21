import { gql } from '@apollo/client';

const APPLY_MACHINE_TRANSLATION_ALL_PAGES = gql`mutation applyMachineTranslationOnAllPages($data: ApplyMachineTranslationOnAllPagesRequest) {
    applyMachineTranslationOnAllPages(data: $data) {
      status
      error
    }
}`;

export default APPLY_MACHINE_TRANSLATION_ALL_PAGES;