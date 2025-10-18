/*
  # Create product status enum type

  1. Enums
    - `product_status` enum with values: draft, active, inactive
  
  This enum will be used to define product status in the products table.
*/

CREATE TYPE product_status AS ENUM ('draft', 'active', 'inactive');