# ==== CONFIGURE =====
# Use a Node 16 base image
FROM node:14.17.1 
# Set the working directory to /app inside the container
WORKDIR /app
# Copy app files
COPY . .

#RUN npm install --global yarn@1.22.17
RUN yarn set version 1.22.17

# ==== BUILD =====
# Install dependencies
RUN yarn install
# Build the app
RUN yarn run build
# ==== RUN =======
# Set the env to "production"
ENV NODE_ENV production
# Expose the port on which the app will be running (3000 is the default that `serve` uses)
EXPOSE 3000
# Start the app
CMD [ "npx", "serve", "build" ]