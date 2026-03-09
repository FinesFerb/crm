import { Client, Account, Databases, TablesDB, Storage } from "appwrite";
// import { useRuntimeConfig } from "#app";

export const getAppwrite = () => {
  // const config = useRuntimeConfig();
  const client = new Client()
    .setEndpoint("https://fra.cloud.appwrite.io/v1") // config.public.appwriteEndpoint
    .setProject("69993d9400180c03422f"); // config.public.appwriteProjectId
  const account = new Account(client);
  const tablesDb = new TablesDB(client);
  const databases = new Databases(client);
  const storage = new Storage(client);
  return { client, account, databases, tablesDb, storage };
};