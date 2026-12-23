FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /build
COPY pom.xml .
COPY src/ src/
RUN mvn -B -ntp package

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /build/target/jobtrack-*.jar app.jar
USER 10001:10001
ENV SPRING_PROFILES_ACTIVE=render PORT=10000
EXPOSE 10000
ENTRYPOINT ["java", "-Xms64m", "-Xmx240m", "-Xss512k", "-XX:ActiveProcessorCount=2", "-XX:+UseSerialGC", "-jar", "app.jar"]
