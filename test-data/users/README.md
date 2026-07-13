# test-data/users/

Per-role test accounts. Add one file per role, e.g. `member.data.ts`:

```ts
import type { TestUser } from '../types';
import { requireEnvVar } from '../../utils/env/envUtils';

export const memberUser: TestUser = {
  email: requireEnvVar('TEST_MEMBER_EMAIL'),
  password: requireEnvVar('TEST_MEMBER_PASSWORD'),
};
```

Never hardcode a real password or email here — pull credentials from environment variables (set
in `.env.automation`, locally, and as CI secrets) so this file is safe to commit.
