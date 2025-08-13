# Student Data Sync via RabbitMQ with Outbox/Inbox Pattern (POC)

This project is a **proof-of-concept (POC)** demonstrating reliable microservices communication using **NestJS**, **TypeORM/MikroORM**, **RabbitMQ**, and the **Outbox/Inbox pattern**.  

It consists of two independent services:

- **Service One (Producer)** – Receives student data and publishes messages.  
- **Service Two (Consumer)** – Consumes messages, ensures idempotency, and stores student data.  

---

## **Architecture Overview**

1. **Service One (Producer)**
   - Exposes a **POST endpoint** to receive student data.
   - Saves the data in a local database and adds an **outbox message** with a unique `messageId`.
   - Publishes messages to **RabbitMQ**.

2. **RabbitMQ**
   - Acts as the **message broker**, delivering messages from Service One to Service Two.

3. **Service Two (Consumer)**
   - Consumes messages from RabbitMQ.
   - Uses an **inbox table** to avoid duplicate processing.
   - Persists student data in its database.

**Key Concepts Implemented:**
- Outbox pattern (reliable message storage before publishing)  
- Inbox pattern (idempotent processing in consumer)  
- Event-driven microservices architecture  
- Dockerized services with separate Postgres instances  

---

## **Commands**

1. **Publish Message (Service One)**  
docker exec -it service-one npm run handle-messages -- publish-message -l 5

2. **Consume Message (Service Two)**  
docker exec -it service-two npm run handle-messages -- handle-messages -l 5

3. **Migration Up**  
npm run migration:up

4. **Migration down**  
npm run migration:down

