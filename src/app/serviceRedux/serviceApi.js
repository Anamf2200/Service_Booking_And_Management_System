

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'





 export const serviceApi= createApi({
    reducerPath:"serviceApi",
     tagTypes: ["Service"],
    baseQuery:fetchBaseQuery({
        baseUrl:`http://localhost:3000`,
         tagTypes: ["Service"],
        prepareHeaders:(headers,{getState})=>{
            const token= getState().auth.token
            if(token){
                headers.set("Authorization",`Bearer ${token}`)
            }
            return headers
        }
    }),

    endpoints:(builder)=>({
        addService:builder.mutation({
            query:(newService)=>({
                url:"/api/services",
                method:"POST",
                body:newService,

            }),
invalidatesTags: [{ type: "Service", id: "LIST" }], // ✅ refresh list

        }),
        getService:builder.query({
            query:()=>`/api/services`,
            providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ _id }) => ({ type: "Service", id: _id })),
              { type: "Service", id: "LIST" },
            ]
          : [{ type: "Service", id: "LIST" }],
        }),
        getServiceById:builder.query({
            query:(id)=>`/api/services/${id}`,
                  providesTags: (result, error, id) => [{ type: "Service", id }],

            

             
        }),

           updateService:builder.mutation({
        query:({servicesId,...newService})=>({
            url:`/api/services/${servicesId}`,
            method:"PUT",
            body:newService,

        }),
         invalidatesTags: (result, error, { servicesId }) => [
        { type: "Service", id: servicesId }, // refresh this service
        { type: "Service", id: "LIST" }, // refresh list
      ],


    }),

    
    deleteService:builder.mutation({
        query:(id)=>({
             url:`/api/services/${id}`,
            method:"DELETE",

        }),
              invalidatesTags: [{ type: "Service", id: "LIST" }], 

    }),

    })
 

})

export const {useAddServiceMutation,useGetServiceQuery,useUpdateServiceMutation,useDeleteServiceMutation,useGetServiceByIdQuery}=serviceApi