# Etapa 1: compilar el jar
FROM maven:3.9-eclipse-temurin-21 AS compilar
WORKDIR /app
COPY pom.xml .
RUN mvn -q -B dependency:go-offline
COPY src ./src
RUN mvn -q -B package -DskipTests

# Etapa 2: ejecutar solo el jar
FROM eclipse-temurin:21-jre
RUN useradd --system --no-create-home ultimafila
WORKDIR /app
COPY --from=compilar /app/target/*.jar app.jar
USER ultimafila
EXPOSE 8093
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]
