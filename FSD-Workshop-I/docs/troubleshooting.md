# Troubleshooting

## node is not recognised
Install the current Node.js LTS release, reopen the terminal and verify with `node --version`.

## Cannot find module
Run `npm install` from the `FSD-Workshop-I` directory.

## Port already in use
Stop the other process using the port, or change the PORT constant in the relevant example.

## MongoDB connection fails
Confirm that MongoDB is running, check the connection URI in your local `.env`, and verify network access for Atlas. Never paste credentials into source files or commit them.

## GraphQL page does not open
Start the GraphQL server first and visit the exact `/graphql` URL shown in the terminal.
