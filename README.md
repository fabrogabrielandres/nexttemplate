Description
Run in dev
Clone the repository.
Create a copy of .env.template, rename it to .env, and change the environment variables.
Install dependencies npm install
Start the database docker compose up -d
Run Primsa migrations ```npx prisma migrate dev````
Run seed npm run seed
Run the project npm run dev
Run in prod


test git