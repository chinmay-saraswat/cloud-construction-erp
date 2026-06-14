# Stage 1: Build the JAR
FROM maven:3.9.6-eclipse-temurin-21 AS build
WORKDIR /app

# Copy dependency configuration and cache dependencies
COPY pom.xml .
RUN mvn dependency:go-offline -B

# Copy source code and build package
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Runtime Environment
FROM eclipse-temurin:21-jre-jammy
WORKDIR /app

# Copy the built jar from build stage
COPY --from=build /app/target/*.jar app.jar

# Setup environment defaults
ENV DB_HOST=mysql
ENV DB_PORT=3306
ENV DB_NAME=construction_erp
ENV DB_USERNAME=root
ENV DB_PASSWORD=root
ENV FILE_UPLOAD_PATH=/app/uploads

# Expose port and run the jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
