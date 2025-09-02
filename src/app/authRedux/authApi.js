
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const authApi=createApi({
    reducerPath:"authApi",
    baseQuery:fetchBaseQuery({
        baseUrl:`http://localhost:3000`,
        prepareHeaders:(headers,{getState})=>{
            const token= getState().auth.token
            if(token){
                headers.set(`Authorization`,`Bearer ${token}`)
            }
            return headers
        }
    }),
    endpoints:(builder)=>({
        login:builder.mutation({
            query:(credentials)=>({
                url:"/api/auth/login",
                method:"POST",
                body:credentials
            }),
        }),

        signUp:builder.mutation({
            query:(newUser)=>{
               if(newUser instanceof FormData){
                return {
                    url: "/api/user",
        method: "POST",
        body: newUser,
        headers: {},
                }
               }
            }
        }),

        getUser:builder.query({
            query:()=>`/api/user`
        }),

        getUserProfile:builder.query({
            query:()=>'/api/auth/login/protectedRoute'
        })
    })
})


export const {useLoginMutation,useSignUpMutation,useGetUserProfileQuery,useGetUserQuery}=authApi