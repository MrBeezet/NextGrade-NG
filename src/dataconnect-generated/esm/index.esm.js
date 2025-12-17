import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'nextgradeng',
  location: 'us-east4'
};

export const createTutorProfileRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateTutorProfile', inputVars);
}
createTutorProfileRef.operationName = 'CreateTutorProfile';

export function createTutorProfile(dcOrVars, vars) {
  return executeMutation(createTutorProfileRef(dcOrVars, vars));
}

export const getTutorProfileByUserIdRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetTutorProfileByUserId', inputVars);
}
getTutorProfileByUserIdRef.operationName = 'GetTutorProfileByUserId';

export function getTutorProfileByUserId(dcOrVars, vars) {
  return executeQuery(getTutorProfileByUserIdRef(dcOrVars, vars));
}

export const updateUserBioRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserBio', inputVars);
}
updateUserBioRef.operationName = 'UpdateUserBio';

export function updateUserBio(dcOrVars, vars) {
  return executeMutation(updateUserBioRef(dcOrVars, vars));
}

export const listSubjectsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListSubjects');
}
listSubjectsRef.operationName = 'ListSubjects';

export function listSubjects(dc) {
  return executeQuery(listSubjectsRef(dc));
}

