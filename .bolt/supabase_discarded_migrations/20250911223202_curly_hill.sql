/*
  # Create user role enum type

  1. Enums
    - `user_role` enum with values: buyer, seller, admin, both
  
  This enum will be used to define user roles in the profiles table.
*/

CREATE TYPE user_role AS ENUM ('buyer', 'seller', 'admin');