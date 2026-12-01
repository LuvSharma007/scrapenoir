import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { username } from "better-auth/plugins";
import { MongoClient } from 'mongodb'

const mongoDBConnectionString = process.env.MONGODB_CONNECTION_STRING
const mongoDbName = process.env.MONGODB_NAME
const googleClientId = process.env.GOOGLE_CLIENT_ID
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET
const isProduction = process.env.NODE_ENV

if (!mongoDBConnectionString || !googleClientId || !googleClientSecret) {
    throw new Error('Missing MongoDB Environment variables')
}

export const mongodb = new MongoClient(mongoDBConnectionString).db(mongoDbName)

export const auth = betterAuth({
  database:mongodbAdapter(mongodb),
  baseURL:process.env.NODE_ENV === 'production' ? process.env.BETTER_AUTH_URL : "http://localhost:4000",
  emailAndPassword: { 
    enabled: true, 
  }, 
  plugins:[
    username()
  ],
  socialProviders: { 
    github: { 
      clientId: process.env.GITHUB_CLIENT_ID as string, 
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
    }, 
  }, 
  advanced:{
    crossSubDomainCookies:{
      enabled:true
    },
    useSecureCookies:isProduction === "production" ? true : false,
    cookiePrefix:'Scrapernoir'
  },
  defaultCookieAttributes:{
    secure: isProduction === 'production' ? true : false,
    sameSite: isProduction === 'production' ? 'None' : 'Lax',
    httpOnly: true
  },
  trustedOrigins:[
    'http://localhost:3000',
    'http://localhost:4000',  
  ]
});