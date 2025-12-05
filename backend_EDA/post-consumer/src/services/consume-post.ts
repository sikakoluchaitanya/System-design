import kafkaConfig from "../config/kafka.config";
import PostModel from "../model/post";

export const postConsumer = async () => {
    const messages: any[] = []; // not a good practice for production, use a proper queue system
    let proccessing = false;

    try {
        await kafkaConfig.subscribeTopic("posts");
        await kafkaConfig.consume(async (message) => {
            messages.push(message);
            console.log("Message pushed to processing queue", message);

            if(messages.length > 100){
                await processMessages();
            }
        });

        setInterval(processMessages, 5000); // Process messages every 5 seconds
    } catch (error) {
        console.error("Error in post consumer service:", error);
    }

    async function processMessages() {
        if(messages.length > 0 && !proccessing){
            proccessing = true;
            const batchToProcess = [...messages];
            messages.length = 0; // Clear the original array

            try {
                await PostModel.insertMany(batchToProcess, { ordered: false });
                console.log(`Processed batch of ${batchToProcess.length} messages`);
            } catch (error) {
                console.error("Error processing batch messages:", error);
                messages.push(...batchToProcess);
            } finally {
                proccessing = false;
            }
        }
    }
}

