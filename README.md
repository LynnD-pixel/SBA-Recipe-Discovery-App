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

## Technologies Used

React

Vite

React Router

Context API

Custom React Hooks

LocalStorage

TheMealDB API


## Installation

Clone the repository:

git clone https://github.com/LynnD-pixel/SBA-Recipe-Discovery-App

Navigate to the project folder:

cd recipe-discovery-app

Install dependencies:

npm install

Start the deve server:

npm run dev

Open the application in your browser:

http://localhost:5173


## Reflection
The most challenging part of this project was managing the application state across multiple pages while keeping the code organized. Making sure that favorites updated correctly across different components was also challenging. Creating a reusable useFetch custom hook was helpful. Instead of writing data fetching logic in every component, the hook centralized loading, error handling, and API requests this made the code cleaner and easier to maintain. To improve this app, I will update the css design 