import NextAuth from "next-auth";
import Facebook from "next-auth/providers/facebook";
import GoogleProvider from "next-auth/providers/google";

export const authConfig = {
  providers: [
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID as string,
      clientSecret: process.env.AUTH_GOOGLE_SECRET as string,
    }),
    Facebook({
      clientId: process.env.AUTH_FACEBOOK_ID as string,
      clientSecret: process.env.AUTH_FACEBOOK__SECRET as string ,
    }),
  ], callbacks:{
    authorized({auth , request}){
      return  !!auth?.user
    },
  },
  pages:{
    signIn:'/signin',
  }
};

export const { auth, handlers: { GET, POST } , signIn} = NextAuth(authConfig);
