# Recipe Discovery App

A React application that allows users to discover recipes using the TheMealDB API. Users can browse recipe categories, view detailed recipes, search for meals, and save their favorite recipes for quick access.
The application demonstrates React fundamentals, including custom hooks, global state management with Context API, and client-side routing.

## Features
### Browse Recipe Categories

The home page displays all available recipe categories from TheMealDB API.

Each category links to a page showing recipes belonging to that category.

Example categories include:

Seafood

Beef

Chicken

Dessert

Vegetarian

## Reflection
The most challenging part of this project was managing the application state across multiple pages while keeping the code organized. Making sure that favorites updated correctly across different components was also challenging. Creating a reusable useFetch custom hook was helpful. Instead of writing data fetching logic in every component, the hook centralized loading, error handling, and API requests this made the code cleaner and easier to maintain. To improve this app, I will update the css design 