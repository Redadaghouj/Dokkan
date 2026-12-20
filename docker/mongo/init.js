const fs = require('fs');

const dbName = process.env.MONGO_DB_NAME;
const appDb = db.getSiblingDB(dbName);
const username = process.env.MONGO_APP_USERNAME;
const password = fs.readFileSync('/run/secrets/mongo_app_password', 'utf8');

appDb.createUser({
    user: username,
    pwd: password,
    roles: [{role: "readWrite", db: dbName}]
});
