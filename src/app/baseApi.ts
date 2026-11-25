import { createApi } from "@reduxjs/toolkit/query/react"
import { baseQueryWithReauth } from "@/app/baseQueryWithReauth.ts"

export const baseApi = createApi({
  reducerPath: "baseApi",
  tagTypes: ["Playlist", "Auth"],
  baseQuery: baseQueryWithReauth,
  // keepUnusedDataFor: 40, // кэш глобально умирает через 40 сек
  // refetchOnFocus: true, // обновляет глобально данные, когда вернул фокус на страницу, но уходят обсолютно все запросы
  // refetchOnReconnect: true, // обновляет глобально данные, после того как не было соединение с сетью
  // skipSchemaValidation: process.env.NODE_ENV === "production", // отключить zod глобально
  endpoints: () => ({}),
})
