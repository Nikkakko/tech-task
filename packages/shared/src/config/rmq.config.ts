export const RMQ_CONFIG = {
  url: process.env.RABBITMQ_URL || "amqp://rabbitmq:5672",
  queue: "jwt_queue",
};

export const RMQ_PATTERNS = {
  JWT_SIGN: "jwt.sign",
  JWT_DECODE: "jwt.decode",
};
