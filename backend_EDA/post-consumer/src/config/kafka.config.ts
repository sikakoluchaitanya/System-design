import { Kafka, logLevel, Consumer } from "kafkajs";

class KafkaConfig {
    private kafka: Kafka;
    public consumer: Consumer;
    public brokers: string;

    constructor() {
        this.brokers = process.env.KAFKA_BROKERS || "10.0.101.222:9092";

        this.kafka = new Kafka({
            clientId: "post-consumer",
            brokers: [this.brokers],
            logLevel: logLevel.ERROR,
        });

        this.consumer = this.kafka.consumer({
            groupId: "post-consumer-" + Date.now(),
        });
    }

    async connect(): Promise<void> {
        try {
            await this.consumer.connect();
            console.log("Kafka consumer connected");
        } catch (error: any) {
            console.error("Error connecting Kafka consumer:", error);
        }
    }

    async subscribeTopic(topic: string): Promise<void> {
        try {
            await this.consumer.subscribe({
                topic,
                fromBeginning: true,
            });
            console.log(`Subscribed to topic: ${topic}`);
        } catch (error: any) {
            console.error(`Error subscribing to topic ${topic}:`, error);
        }
    }

    async consume(callback: (message: any) => void): Promise<void> {
        try {
            await this.consumer.run({
                eachMessage: async ({ topic, partition, message }) => {
                    callback(JSON.parse(message?.value?.toString()!));
                },
            });
        } catch (error: any) {
            console.error("Error consuming messages:", error);
        }
    }

    async disconnect(): Promise<void> {
        try {
            await this.consumer.disconnect();
            console.log("Kafka consumer disconnected");
        } catch (error: any) {
            console.error("Error disconnecting Kafka consumer:", error);
        }
    }
}

export default new KafkaConfig();
