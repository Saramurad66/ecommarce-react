import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";
//configuration of next
export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "myLogin",
      credentials: {
        email: {
          label: "email",
          type: "email",
          placeholder: "example@example.com",
        },
        password: {
          label: "password",
          type: "password",
          placeholder: "*********8",
        },
      },
      async authorize(credentials, req) {
        try {
          const res = await fetch(
            "https://ecommerce.routemisr.com/api/v1/auth/signin",
            {
              method: "POST",
              body: JSON.stringify({
                email: credentials?.email,
                password: credentials?.password,
              }),
              headers: {
                "Content-Type": "application/json",
              },
            },
          );

          const result = await res.json();

          console.log("Result of Login:", result);

          if (!res.ok) {
            throw new Error(result.massage);
          }
          console.log("authurize result", result.token);
          const jwt: { id: string } = jwtDecode(result.token);

          return {
            id: jwt.id,
            name: result.user.name,
            email: result.user.email,
            accessToken: result.token,
          };
        } catch (err) {
          throw new Error((err as Error).message || "invalid login");
        }
      },
    }),
  ],
  callbacks: {
    jwt(param) {
      if (param.user) {
        param.token.routToken = param.user.accessToken;
        param.token.id = param.user.id;
      }

      return param.token;
    },
    session({ token, session }) {
      session.id = token.id;

      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};
