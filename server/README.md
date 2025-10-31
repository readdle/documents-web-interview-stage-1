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

Note: Use in-memory storage (an array) for people in the server for this exercise.

1. Add CRUD endpoints in REST style:

   - we already get people with GET `/api/people`
   - add the endpoint to add more people
   - add an endpoint to change person's age
   - add an endpoint to delete a person

2. Make an endpoint `adult-names` that returns **only** the names of adults (age >= 18) sorted by age descending (oldest first).
   If it was in SQL, how would you do it then?
3. Add validation to endpoints (how and where you think is necessary)
4. Add proper HTTP status codes to responses depending on the situation
5. Properly type every request and response, see the interface below:

   ```ts
   Request<RouteParams, ResponseBody, RequestBody, QueryParams>
   Response<ResponseBody>
   ```

6. Ensure that names are unique when adding a person (return an error otherwise).
7. Add query parameters to the GET `/api/people` endpoint to filter by age range and name partials, validate and implement these filters.
8. Add a global error handler that returns errors in a consistent format. (?)
9. Add request logging - simple logging middleware that logs: HTTP method, URL, and response status code for each request. (?)
