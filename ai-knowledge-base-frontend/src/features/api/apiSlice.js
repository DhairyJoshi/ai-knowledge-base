import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:8000/' }),
  endpoints: (builder) => ({
    search: builder.query({
      query: (searchTerm) => `search/?q=${searchTerm}`,
    }),
    addDocument: builder.mutation({
      query: (newDocument) => ({
        url: 'add-document/',
        method: 'POST',
        body: newDocument,
      }),
    }),
  }),
});

export const { useSearchQuery, useAddDocumentMutation } = apiSlice;