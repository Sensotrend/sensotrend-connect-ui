FROM tomcat:8.5.69-jdk11-openjdk-slim-buster
ADD ./build-gradle/libs/*.war /usr/local/tomcat/webapps/