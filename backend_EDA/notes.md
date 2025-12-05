### Event driven architecture

-> this has 3 main component producer, broker and consumer
-> this is the reason its highly decopuled

ops - operations per second

#### tech-stack
Hono.js (for both the servers producer and consumer)
zookeeper - docker image running 
kafka - as this is older version on kafka where we need zookeeper as a dependency

confluentinc/cp-kafka(7.2.1) -- this version need zookeeper

kafkajs

K6 for the testing