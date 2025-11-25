import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api', // optional, defaults to 'api'
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:8080/' }),
  tagTypes: ['Posts', 'Users'], // optional, for cache invalidation
  endpoints: (builder) => ({
    // RegistrationForm - Public access
    registerUser: builder.mutation({
      query: (data) => ({    
        url: 'registerUser',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['registerUser'],
    }),
    // ReRegistrationForm - Admin access required
    re_registerUser: builder.mutation({
      query: (data) => ({    
        url: 're_registerUser',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['re_registerUser'],
    }),
    // CancelRegistrationForm - Admin access required
    cancelRegistration: builder.mutation({
      query: (data) => ({    
        url: 'cancelRegistration',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['cancelRegistration'],
    }),
    // ForgetRegistrationForm - Admin access required
    forgotRegistration: builder.mutation({
      query: (data) => ({    
        url: 'forgotRegistration',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['forgotRegistration'],
    }),
    // UpdateCertificateForm - Admin access required
    updateCertificate: builder.mutation({
      query: (data) => ({    
        url: 'updateCertificate',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['updateCertificate'],
    }),
    // PrintCertificateForm - Public access (for certificate retrieval)
    printCertificate: builder.query({
      query: (params) => ({
        url: 'printCertificate',
        method: 'GET',
        params: params, // Query parameters like registrationNumber, state, etc.
      }),
    }),
    // UdyogCertificateForm - Public access
    udyogCertificate: builder.mutation({
      query: (data) => ({    
        url: 'udyogCertificate',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['udyogCertificate'],
    }),
    // Blogs
    getBlogs: builder.query({
      query: () => ({
        url: 'getBlogs'
      })
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useRegisterUserMutation,
  useRe_registerUserMutation,
  useCancelRegistrationMutation,
  useForgotRegistrationMutation,
  useUpdateCertificateMutation,
  usePrintCertificateQuery,
  useLazyPrintCertificateQuery,
  useUdyogCertificateMutation,
  useGetBlogsQuery
} = api;

