import { Admin, Kafka, logLevel, Producer } from "kafkajs";

class KafkaConfig {
    private kafka: Kafka;
    public producer: Producer;
    public admin: Admin;
    public brokers: string;

    constructor() {
        this.brokers = process.env.KAFKA_BROKERS || "10.0.101.222:9092";
        this.kafka = new Kafka({
            clientId: "post-producer",
            brokers: [this.brokers],
            logLevel: logLevel.ERROR,
        });

        this.producer = this.kafka.producer();
        this.admin = this.kafka.admin(); // admin can create topics and manage cluster
    }

    async connect(): Promise<void> {
        await this.producer.connect();
        await this.admin.connect();
        console.log("Kafka Producer and Admin connected");
    } catch (error: any) {
        console.error("Error connecting Kafka Producer or Admin:", error);
    }

    async createTopic(topic: string): Promise<void> {
        try {
            await this.admin.createTopics({
                topics: [{ topic, numPartitions: 1 }],
            });
            console.log(`Topic "${topic}" created successfully`);
        } catch (error: any) {
            console.error(`Error creating topic "${topic}":`, error);
        }
    }

    async sentToTopic(topic: string, messages: string): Promise<void> {
        try {
            await this.producer.send({
                topic,
                messages: [{ value: messages }],
            });
            console.log(`Messages sent to topic "${topic}" successfully`);
        } catch (error: any) {
            console.error(`Error sending messages to topic "${topic}":`, error);
        }
    }

    async disconnect(): Promise<void> {
        try {
            await this.producer.disconnect();
            await this.admin.disconnect();
            console.log("Kafka Producer and Admin disconnected");
        } catch (error: any) {
            console.error("Error disconnecting Kafka Producer or Admin:", error);
        }
    }
}

export default new KafkaConfig();