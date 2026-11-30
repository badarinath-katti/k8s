FROM eclipse-temurin:25-jre-alpine
WORKDIR /app
COPY srv/target/books-exec.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
ENTRYPOINT ["sh", "-c", "export BOOKS_DB_PASSWORD=$(cat /vault/secrets/db-password 2>/dev/null | tr -d '\\n' || echo '') && java -jar app.jar"]