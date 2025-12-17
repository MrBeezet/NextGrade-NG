const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'nextgradeng',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createTutorProfileRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateTutorProfile', inputVars);
}
createTutorProfileRef.operationName = 'CreateTutorProfile';
exports.createTutorProfileRef = createTutorProfileRef;

exports.createTutorProfile = function createTutorProfile(dcOrVars, vars) {
  return executeMutation(createTutorProfileRef(dcOrVars, vars));
};

const getTutorProfileByUserIdRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetTutorProfileByUserId', inputVars);
}
getTutorProfileByUserIdRef.operationName = 'GetTutorProfileByUserId';
exports.getTutorProfileByUserIdRef = getTutorProfileByUserIdRef;

exports.getTutorProfileByUserId = function getTutorProfileByUserId(dcOrVars, vars) {
  return executeQuery(getTutorProfileByUserIdRef(dcOrVars, vars));
};

const updateUserBioRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdateUserBio', inputVars);
}
updateUserBioRef.operationName = 'UpdateUserBio';
exports.updateUserBioRef = updateUserBioRef;

exports.updateUserBio = function updateUserBio(dcOrVars, vars) {
  return executeMutation(updateUserBioRef(dcOrVars, vars));
};

const listSubjectsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListSubjects');
}
listSubjectsRef.operationName = 'ListSubjects';
exports.listSubjectsRef = listSubjectsRef;

exports.listSubjects = function listSubjects(dc) {
  return executeQuery(listSubjectsRef(dc));
};
