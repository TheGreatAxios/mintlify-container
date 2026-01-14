FROM node:20-bullseye-slim

# Install Mintlify globally
RUN npm install -g mintlify

# Set working directory
WORKDIR /mintlify-project

# Expose default Mintlify port
EXPOSE 3000

# Default command - can be overridden
CMD ["mintlify", "dev", "--port", "3000"]
