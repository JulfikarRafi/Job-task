Project name - Beast Product

Description-
Beast Product is a full-stack product management web application built with Next.js 15 (App Router), MongoDB, and NextAuth.js.
It allows users to view products (from both static data and MongoDB), log in to manage their products, and add new items via a protected dashboard.

Setup & installation instructions-
Here in this project I used NEXT js. So we need to open next js file first , I used Tailwind CSS react icons and Daisy ui So these will also need to install these packages according to docs.

Route Summary-
/                        Landing page (Hero, Product Highlights, Banner, Footer)
/products                Shows all products (static + MongoDB)
/products/[id]           Product details page (supports both static index & MongoDB _id)
/login                   Login page (NextAuth authentication)
/dashboard/add-product   Protected route to add a new product (stored in MongoDB)