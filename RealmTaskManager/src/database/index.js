import { createRealmContext } from '@realm/react';
import { Task }    from '../models/Task';
import { SyncLog } from '../models/SyncLog';

const realmConfig = {
  schema: [Task, SyncLog],
  schemaVersion: 1,
};

export const { RealmProvider,useRealm, useObject, useQuery} = createRealmContext(realmConfig);