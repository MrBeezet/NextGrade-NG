# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createTutorProfile, getTutorProfileByUserId, updateUserBio, listSubjects } from '@dataconnect/generated';


// Operation CreateTutorProfile:  For variables, look at type CreateTutorProfileVars in ../index.d.ts
const { data } = await CreateTutorProfile(dataConnect, createTutorProfileVars);

// Operation GetTutorProfileByUserId:  For variables, look at type GetTutorProfileByUserIdVars in ../index.d.ts
const { data } = await GetTutorProfileByUserId(dataConnect, getTutorProfileByUserIdVars);

// Operation UpdateUserBio:  For variables, look at type UpdateUserBioVars in ../index.d.ts
const { data } = await UpdateUserBio(dataConnect, updateUserBioVars);

// Operation ListSubjects: 
const { data } = await ListSubjects(dataConnect);


```