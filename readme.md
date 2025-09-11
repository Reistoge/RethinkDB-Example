# RethinkDB Example with node.js

## Setup, Install dependencies
Inside project folder run:
```bash
npm init -y
npm install rethinkdb
```
if they are already in package.json just run:
```bash
npm install
```
## Running the example

### First run rethinkdb image with dockerfile
Install the latest RethinkDB image from [Docker Hub](https://hub.docker.com/_/rethinkdb/).

run the container with:
```bash
docker build -t my-rethinkdb -f dockerfile .
docker run -p 8080:8080 -p 28015:28015 -p 29015:29015 my-rethinkdb
```

## Run the app.js
In another terminal run:
```bash
node app.js
```
You should see the output of the database operations in the terminal.

## finally add the data to see the changefeed in action
In another terminal run:
```bash
node add.js
```

[Changefeeds in RethinkDb](https://rethinkdb.com/docs/changefeeds/javascript/)
