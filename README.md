# ExploreBBSR - Discover Bhubaneswar



ExploreBBSR is a full-stack city discovery platform designed to help people explore Bhubaneswar, Odisha. Discover popular places, temples, heritage sites, food, cafes, events, transport information, and local news in one place.


## Screenshots

### Homepage

![ExploreBBSR Homepage](explore-bbsr/public/images/homepage.png)

## Features



- **Places:** Explore temples, heritage sites, nature destinations, and shopping locations.

- **Food:** Discover local food and popular food destinations.

- **Cafes:** Browse cafes around Bhubaneswar.

- **Interactive Map:** Explore locations using an interactive map.

- **Transport:** Access local transport information.

- **News:** Browse city-related news and updates.

- **Events:** Discover events happening in Bhubaneswar.

- **Search and Filters:** Find relevant places and content.

- **Admin Dashboard:** Manage platform content.

- **Authentication:** Secure admin authentication.



## Tech Stack



### Frontend

- Next.js

- React

- TypeScript

- Tailwind CSS

- React Leaflet

- Leaflet

- Lucide React

- React Icons



### Backend

- Node.js

- Express.js

- MongoDB

- Mongoose

- JSON Web Token (JWT)

- bcryptjs

- Cookie Parser

- Helmet

- Express Rate Limit

- Morgan



## Project Structure



```text

my-bhubaneswar-explore/

â”‚

â”œâ”€â”€ backend/

â”‚   â”œâ”€â”€ config/

â”‚   â”œâ”€â”€ controllers/

â”‚   â”œâ”€â”€ middleware/

â”‚   â”œâ”€â”€ models/

â”‚   â”œâ”€â”€ routes/

â”‚   â”œâ”€â”€ server.js

â”‚   â””â”€â”€ package.json

â”‚

â”œâ”€â”€ explore-bbsr/

â”‚   â”œâ”€â”€ app/

â”‚   â”œâ”€â”€ components/

â”‚   â”œâ”€â”€ data/

â”‚   â”œâ”€â”€ lib/

â”‚   â”œâ”€â”€ public/

â”‚   â””â”€â”€ package.json

â”‚

â””â”€â”€ README.md

```



## Getting Started



### Prerequisites



- Node.js

- npm

- MongoDB Atlas account or a local MongoDB instance



### 1. Clone the Repository



```bash

git clone https://github.com/Aishwarya-524/my-bhubaneswar-explore.git

cd my-bhubaneswar-explore

```



### 2. Configure the Backend



```bash

cd backend

npm install

```



Create a `.env` file inside the `backend` directory:



```env

PORT=5000

FRONTEND_URL=http://localhost:3000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secure_jwt_secret

JWT_EXPIRES_IN=your_jwt_expiration

ADMIN_NAME=your_admin_name

ADMIN_EMAIL=your_admin_email

ADMIN_PASSWORD=your_admin_password

```



Replace the placeholder values with your own configuration. Never commit your `.env` file.



Start the backend:



```bash

npm run dev

```



The backend runs on:



```text

http://localhost:5000

```



### 3. Configure the Frontend



Open another terminal:



```bash

cd explore-bbsr

npm install

```



Create a `.env.local` file inside the `explore-bbsr` directory:



```env

NEXT_PUBLIC_API_URL=http://localhost:5000

```



Start the frontend:



```bash

npm run dev

```



Open:



```text

http://localhost:3000

```



## Production Build



To create a production build of the frontend:



```bash

cd explore-bbsr

npm run build

```



To start the frontend in production mode:



```bash

npm start

```



## Environment Variables



Environment files are intentionally excluded from version control. Create your own local environment files using the examples above.



## Future Improvements



- Production deployment

- Additional city discovery features

- Improved user experience

- More local attractions and destinations



## Author



**Aishwarya Aswini Swain**



- GitHub: [Aishwarya-524](https://github.com/Aishwarya-524)

- Portfolio: [aishwarya-swain.vercel.app](https://aishwarya-swain.vercel.app)



---



Made with â¤ï¸ for exploring Bhubaneswar, Odisha.




