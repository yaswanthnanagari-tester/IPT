import { test } from '@playwright/test';
import { readFile } from 'fs/promises';
import { join } from 'path';

test('Print mobile number for id 102', async () => {
  const usersText = await readFile(join(process.cwd(), 'users.json'), 'utf8');
  const users = JSON.parse(usersText);
  const user = users.find(u => u.id === 102);

  if (user) {
    console.log('Mobile Number:', user.mobileNo);
  } else {
    console.log('User not found');
  }
});