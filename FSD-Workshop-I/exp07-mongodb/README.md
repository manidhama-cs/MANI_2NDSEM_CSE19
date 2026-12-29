# Experiment 7 — MongoDB setup

1. Start MongoDB locally or create a free MongoDB Atlas cluster.
2. Open MongoDB Shell (`mongosh`) or the Atlas shell.
3. Run:

```javascript
use studentDB
db.createCollection("students")
show collections
```

The database is created when the first collection or document is written. Do not put database passwords or Atlas connection strings in this repository.
