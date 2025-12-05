import kafkaConfig from "./config/kafka.config";

export const init = async () => {
    try {
        await kafkaConfig.connect();
        await kafkaConfig.createTopic("posts");
    } catch (error) {
        console.error("Error during service initialization:", error);
        process.exit(1);
    }
}