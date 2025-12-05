import { connectDB } from './config/db.config';
import kafkaConfig from './config/kafka.config';
import { postConsumer } from './services/consume-post';

export const init = async () => {
    try {
        await connectDB();
        await kafkaConfig.connect();
        await postConsumer();
    } catch (error) {
        console.error("Error during service initialization:", error);
        process.exit(1);
    }
}