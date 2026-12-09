import { loadEnv, defineConfig } from "@medusajs/framework/utils"

loadEnv(process.env.NODE_ENV || "development", process.cwd())

const hasObjectStorage = Boolean(
  process.env.AWS_ACCESS_KEY_ID &&
    process.env.AWS_SECRET_ACCESS_KEY &&
    process.env.AWS_ENDPOINT_URL_S3 &&
    process.env.S3_BUCKET
)

// Neon Object Storage sets access per bucket and requires path-style S3 URLs.
const fileModule = hasObjectStorage
  ? [
      {
        resolve: "@medusajs/medusa/file",
        options: {
          providers: [
            {
              resolve: "@medusajs/medusa/file-s3",
              id: "s3",
              options: {
                file_url:
                  process.env.S3_FILE_URL ||
                  `${process.env.AWS_ENDPOINT_URL_S3}/${process.env.S3_BUCKET}`,
                access_key_id: process.env.AWS_ACCESS_KEY_ID,
                secret_access_key: process.env.AWS_SECRET_ACCESS_KEY,
                region: process.env.AWS_REGION || "us-east-2",
                bucket: process.env.S3_BUCKET,
                endpoint: process.env.AWS_ENDPOINT_URL_S3,
                acl: false,
                additional_client_config: { forcePathStyle: true },
              },
            },
          ],
        },
      },
    ]
  : []

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    },
  },
  modules: [
    ...fileModule,
    {
      resolve: "@medusajs/medusa/payment",
      options: {
        providers: [
          {
            resolve: "./src/modules/paystack",
            id: "paystack",
            options: {
              secret_key: process.env.PAYSTACK_SECRET_KEY,
              public_key: process.env.PAYSTACK_PUBLIC_KEY,
              callback_url: process.env.PAYSTACK_CALLBACK_URL,
            },
          },
          {
            resolve: "./src/modules/cod",
            id: "cod",
            options: {},
          },
          {
            resolve: "./src/modules/bank-transfer",
            id: "bank-transfer",
            options: {},
          },
          {
            resolve: "./src/modules/whatsapp",
            id: "whatsapp",
            options: {
              whatsapp_url:
                process.env.WHATSAPP_URL ||
                "https://wa.me/message/65E6TRAWCOOKC1",
            },
          },
        ],
      },
    },
  ],
})
