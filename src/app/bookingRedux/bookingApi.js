

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'



export const bookingApi=createApi({
    reducerPath:"bookingApi",
    baseQuery:fetchBaseQuery({
        baseUrl:"http://localhost:3000",
        prepareHeaders:(headers,{getState})=>{
            const token=getState().auth.token
            if(token){
                headers.set("Authorization",`Bearer ${token}`)
            }
            return headers
        }
    }),
 tagTypes: ["Booking"],
    endpoints:(builder)=>({
        addBooking:builder.mutation({
            query:(newBooking)=>({
                url:"/api/booking",
                method:"POST",
                body:newBooking
            }),
              invalidatesTags: [{ type: "Booking", id: "LIST" }],

        }),
        getBooking:builder.query({
            query:()=>"/api/booking",
          providesTags: (result) =>
    result?.bookings
      ? [
          ...result.bookings.map(({ _id }) => ({ type: "Booking", id: _id })),
          { type: "Booking", id: "LIST" },
        ]
      : [{ type: "Booking", id: "LIST" }],
        }),
        getBookingById:builder.query({
            query:(id)=>`/api/booking/${id}`,
                              providesTags: (result, error, id) => [{ type: "Booking", id }],

        }),
        updateBooking:builder.mutation({
            query:({bookingId,updateData})=>({
                url:`/api/booking/${bookingId}`,
                method:"PUT",
                body:updateData
            }),
             invalidatesTags: (result, error, { bookingId }) => [
    { type: "Booking", id: bookingId },
    { type: "Booking", id: "LIST" },
  ],
        }),

        deleteBooking:builder.mutation({
            query:(id)=>({
                url:`/api/booking/${id}`,
                method:"DELETE"
            }),
              invalidatesTags: [{ type: "Booking", id: "LIST" }], 

        }),

    })
})

export const{useAddBookingMutation,useGetBookingQuery,useGetBookingByIdQuery,useUpdateBookingMutation,useDeleteBookingMutation}=bookingApi