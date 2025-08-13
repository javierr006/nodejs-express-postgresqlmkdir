module.exports = {
    HOST: "ep-icy-bird-a8xbvr9o-pooler.eastus2.azure.neon.tech",
    USER: "neondb_owner",
    PASSWORD: "npg_R1Crc7lNPoZK",
    DB: "neondb",
    dialect: "postgres",
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  };