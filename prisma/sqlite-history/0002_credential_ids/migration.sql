-- Better Auth matches password credentials by user ID. Preserve existing hashes.
UPDATE "Account" SET "accountId" = "userId" WHERE "providerId" = 'credential';
UPDATE "User" SET "email" = lower(trim("email")) WHERE "email" <> lower(trim("email"));
