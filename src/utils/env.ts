import 'dotenv/config';

export const config = {
  baseURL: process.env.SAUCE_BASE_URL ?? 'https://www.saucedemo.com',
  user: process.env.SAUCE_USER ?? 'standard_user',
  password: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
};
