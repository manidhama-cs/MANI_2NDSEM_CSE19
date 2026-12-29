# Student API notes

The API validates required fields before inserting a student. MongoDB assigns each document an ObjectId. For update and delete operations, use the `_id` returned by the create endpoint. Invalid IDs return 400, missing records return 404, and database failures return 500. Keep the database URI in a local environment variable.
