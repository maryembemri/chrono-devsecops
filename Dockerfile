# Image de base minimale : JRE 21 sur Alpine (peu de paquets, donc peu de vulnerabilites)
FROM eclipse-temurin:21-jre-alpine
# Mise a jour des paquets systeme pour appliquer les correctifs de securite disponibles
RUN apk upgrade --no-cache
# Dossier de travail dans le conteneur
WORKDIR /app
# Copie du jar construit par Maven
COPY target/chrono-0.0.1-SNAPSHOT.jar app.jar
# Utilisateur non-root pour limiter l'impact d'une compromission
RUN addgroup -S app && adduser -S app -G app
USER app
# Port d'ecoute de l'application
EXPOSE 8080
# Commande de demarrage
ENTRYPOINT ["java", "-jar", "app.jar"]