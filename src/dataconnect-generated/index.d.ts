import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateTutorProfileData {
  tutorProfile_insert: TutorProfile_Key;
}

export interface CreateTutorProfileVariables {
  userId: UUIDString;
  bio: string;
  hourlyRate: number;
}

export interface GetTutorProfileByUserIdData {
  tutorProfiles: ({
    id: UUIDString;
    bio: string;
    experience?: string | null;
    hourlyRate: number;
    qualifications?: string | null;
  } & TutorProfile_Key)[];
}

export interface GetTutorProfileByUserIdVariables {
  userId: UUIDString;
}

export interface ListSubjectsData {
  subjects: ({
    id: UUIDString;
    name: string;
    description?: string | null;
  } & Subject_Key)[];
}

export interface Review_Key {
  id: UUIDString;
  __typename?: 'Review_Key';
}

export interface Session_Key {
  id: UUIDString;
  __typename?: 'Session_Key';
}

export interface Subject_Key {
  id: UUIDString;
  __typename?: 'Subject_Key';
}

export interface TutorProfile_Key {
  id: UUIDString;
  __typename?: 'TutorProfile_Key';
}

export interface TutorSubject_Key {
  tutorProfileId: UUIDString;
  subjectId: UUIDString;
  __typename?: 'TutorSubject_Key';
}

export interface UpdateUserBioData {
  user_update?: User_Key | null;
}

export interface UpdateUserBioVariables {
  id: UUIDString;
  bio: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateTutorProfileRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTutorProfileVariables): MutationRef<CreateTutorProfileData, CreateTutorProfileVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTutorProfileVariables): MutationRef<CreateTutorProfileData, CreateTutorProfileVariables>;
  operationName: string;
}
export const createTutorProfileRef: CreateTutorProfileRef;

export function createTutorProfile(vars: CreateTutorProfileVariables): MutationPromise<CreateTutorProfileData, CreateTutorProfileVariables>;
export function createTutorProfile(dc: DataConnect, vars: CreateTutorProfileVariables): MutationPromise<CreateTutorProfileData, CreateTutorProfileVariables>;

interface GetTutorProfileByUserIdRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTutorProfileByUserIdVariables): QueryRef<GetTutorProfileByUserIdData, GetTutorProfileByUserIdVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTutorProfileByUserIdVariables): QueryRef<GetTutorProfileByUserIdData, GetTutorProfileByUserIdVariables>;
  operationName: string;
}
export const getTutorProfileByUserIdRef: GetTutorProfileByUserIdRef;

export function getTutorProfileByUserId(vars: GetTutorProfileByUserIdVariables): QueryPromise<GetTutorProfileByUserIdData, GetTutorProfileByUserIdVariables>;
export function getTutorProfileByUserId(dc: DataConnect, vars: GetTutorProfileByUserIdVariables): QueryPromise<GetTutorProfileByUserIdData, GetTutorProfileByUserIdVariables>;

interface UpdateUserBioRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserBioVariables): MutationRef<UpdateUserBioData, UpdateUserBioVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserBioVariables): MutationRef<UpdateUserBioData, UpdateUserBioVariables>;
  operationName: string;
}
export const updateUserBioRef: UpdateUserBioRef;

export function updateUserBio(vars: UpdateUserBioVariables): MutationPromise<UpdateUserBioData, UpdateUserBioVariables>;
export function updateUserBio(dc: DataConnect, vars: UpdateUserBioVariables): MutationPromise<UpdateUserBioData, UpdateUserBioVariables>;

interface ListSubjectsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListSubjectsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListSubjectsData, undefined>;
  operationName: string;
}
export const listSubjectsRef: ListSubjectsRef;

export function listSubjects(): QueryPromise<ListSubjectsData, undefined>;
export function listSubjects(dc: DataConnect): QueryPromise<ListSubjectsData, undefined>;

