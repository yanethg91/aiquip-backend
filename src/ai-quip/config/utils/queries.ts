export const verifyTokenQuery = `
     query verifyToken($permissions: [String!]!){
           verifyToken(permissions: $permissions)
   }`;

export const syncLicenseLegalPerson = `
        mutation syncLegalPersonData($legalPersonData: LicenseSyncLegalPersonDataDto!){
            syncLegalPersonData(legalPersonData: $legalPersonData)
        }`;
