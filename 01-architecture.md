BU-SEN 209 – SECOND ASSIGNMENT

MEMBER ONE: ARCHITECTURAL LAYERS AND STEPS

1. Determine the Architectural Layer and Step

The Campus Lost-and-Found System will be designed using a Three-Tier Architecture. This architecture is suitable for the system because it separates the user interface, the main operations of the system, and the database where information is stored.

The three layers are explained below:

1. Presentation Layer (Frontend)

This is the part of the system that users interact with directly. Students and staff will use it to create accounts, log in, report missing or found items, search for items, and make claims when they find something that belongs to them.

2. Application Layer (Backend)

This layer controls how the system works. It handles users’ requests, checks login details, processes lost-and-found reports, manages ownership claims, and makes sure users can only access the features they are allowed to use.

3. Data Layer (Database)

This is where all the system’s information is kept. It stores users’ details, reports about lost and found items, ownership claims, records of items received, and updates on the status of each item.

Steps Involved in the System

The system will follow these steps whenever a user performs an operation:

1. A user performs an action on the frontend, such as reporting a lost item.
2. The frontend sends the request to the backend.
3. The backend checks the information provided and confirms that the user has permission to perform the action.
4. The backend processes the request.
5. The database stores the new information or provides the information requested.
6. The backend receives the result and sends it back to the frontend.
7. The frontend displays the result to the user.

2. Define the Components of the Backend

The backend is responsible for handling the main operations of the Campus Lost-and-Found System. It will consist of the following components:

1. Authentication: This handles the registration and login process, allowing users to access the system with their accounts.

2. User Management: This manages the different accounts on the platform, including students, staff, and administrators.

3. Report Management: This allows users to report lost or found items. It also makes it possible to view, edit, and close existing reports.

4. Search and Filtering: This helps users find items by searching with details such as the item name, category, location, and date.

5. Claim Management: This handles requests from users who believe they own a reported item. Staff members can review these requests and either approve or reject them.

6. Custody Management: This keeps records of items that have been handed over to the appropriate staff or lost-and-found office.

7. Status Management: This keeps track of the condition of each report in the system, showing whether an item is still available, has been claimed, or has been resolved.

8. Authorization: This controls what each user is allowed to do based on their role. For example, an administrator will have more control over the system than an ordinary student.

9. Database Management: This handles the storage and retrieval of information, making sure that users’ details, reports, claims, and other records are properly managed.

3. Explain Why You Chose the Technology

For the development of the Campus Lost-and-Found System, we selected technologies that are easy to work with, reliable, and suitable for building a backend application.

The reasons for choosing each technology are explained below:

1. Node.js: We chose Node.js because it allows us to build fast and efficient backend applications. It can also handle multiple requests from users.

2. Express.js: Express.js was selected because it makes building the backend easier. It helps us create routes and handle requests between the frontend and backend.

3. PostgreSQL: We chose PostgreSQL because it is a reliable database system that can store and organize information properly. It also makes it easier to connect related information, such as users, reports, and claims.

4. Prisma ORM: Prisma was selected because it makes it easier for the backend to communicate with the database without writing too many complicated database queries.

5. JWT (JSON Web Token): JWT helps the system confirm the identity of logged-in users and ensures that only authenticated users can access protected parts of the application.

6. bcrypt: We chose bcrypt because it helps protect users’ passwords by hashing them before they are saved in the database.

Overall, these technologies were selected because they work well together and provide the security, speed, and reliability needed to build and maintain the system.



