## Setup:

```bash
docker compose up [--build] # in the root
```

## Prerequisites:

- Once the containers run, you have
  - [WEB](http://localhost:3000/)
  - [API](http://localhost:4000/)
- Endpoint we are looking for is `http://localhost:4000/api/people`

## Tasks:

On the front page there is rendering of people list from the state

1. We need to fetch the people from the API and store them in the state.
2. The fetch must happen in its own `api` function or a hook and must be fully typed.
3. ! In the list on the page show **only** the names of adults (age >= 18) sorted by age descending (oldest first).
4. Don't forget to type everything properly.
5. Fix console errors
6. Fix `Add Person` button so it actually adds a person to the list - only on the client
7. Duplicate name entries are not allowed - show an error message if attempted.
8. Add validation to the inputs
9. Add two values on the page - the number of adults (age >= 18) and the number of minors (age < 18) from that list.
