import { Client, Account, Databases } from "appwrite";
import { useRuntimeConfig } from "#app";

export const getAppwrite = () => {
  const config = useRuntimeConfig();
  const client = new Client()
    .setEndpoint(config.public.appwriteEndpoint)
    .setProject(config.public.appwriteProjectId);
  const account = new Account(client);
  const databases = new Databases(client);
  return { client, account, databases };
};
export { ID } from "appwrite";
