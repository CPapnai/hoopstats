# **HoopStats- Interactive Basketball Statistics Database and Fantasy Hub**







A full-stack, responsive web application for NBA fantasy sports enthusiasts, enabling users to create, manage, and curate their custom basketball rosters with real-time stats integration.







## **Overview**







This project provides a comprehensive platform for fantasy basketball management. It handles user authentication, secure team creation, and player roster operations, backed by a persistent PostgreSQL database and a clean, interactive React interface.







## **Tech Stack**



__Java 21 / Spring Boot 3__: High-performance, secure backend framework.

__Spring Security & JWT__: Robust authentication and authorization.

__React.js__: Dynamic, responsive frontend for user experience.

__PostgreSQL__: Relational database for persistent team and player storage.

__Maven__: Dependency management and build automation.







## **File Structure**





```text

free-ballin/
├── Backend-fixed/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/nba/hoopstats/
│   │   │   │   ├── config/
│   │   │   │   ├── controller/
│   │   │   │   ├── entity/
│   │   │   │   ├── repo/
│   │   │   │   ├── security/
│   │   │   │   ├── service/
│   │   │   │   └── Application.java
│   │   │   └── resources
│   │   └── test/java/com/nba/hoopstats/
│   ├── target/
│   └── pom.xml
|
├── Frontend/
│   ├── src/
│   │   ├── api/          # Backend service calls
│   │   ├── components/   # UI components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utilities/Configs
│   │   ├── pages/        # Route components
│   │   ├── test/         # Vitest/Playwright tests
│   │   ├── types/        # TypeScript interfaces
│   │   ├── App.tsx       # Main App component
│   │   └── main.tsx      # Entry point
│   ├── package.json
│   ├── vite.config.ts    # Vite configuration
│   └── tsconfig.json     # TypeScript configuration
├── .vscode/
├── .gitignore
└── README.md

```



## **Key Features**







__1. User Authentication:__ Secure JWT-based login and registration.







![Log/Register](img/auth.png)







__2. Team Management:__ Create, view, and delete your fantasy team roster.







![Team](img/fantasy.png)







__3. Player Statistics:__  Real-time access to NBA player performance metrics.







![Stats](img/nba.png)







__4. News API:__ Real-time Basketball news and access to articles.







![News](img/news.png)







__5.__ Scores: Access to live Basketball match scorecards.





![Scores](img/scores.png)


# **Getting Started**

To run this project locally, you will need to set up both the backend and frontend environments.

## **Prerequisites**
1. Java 17+ (or your specific version)

2. Maven

3. Node.js (for the frontend)

4. MySQL/Database (ensure your database is running and credentials match your application.properties)


### **Running the Backend**
1. Navigate to the backend directory:

```text
cd backend
```

2. Build the project:

```text
mvn clean install
```

3. Run the application:

```text
mvn spring-boot:run
```

### **Running the Frontend**
1. Navigate to the frontend directory:

```text
cd frontend
```

2. Install dependencies:

```text
npm install
```

3. Start the development server:

```text
npm run dev
```