# POST /api/users/register

## Description

Creates a new user account. The endpoint validates the submitted email and
first name, creates the user with an encrypted password, and returns a JWT
authentication token together with the created user.

## Endpoint

```text
POST /api/users/register
```

## Content Type

```text
Content-Type: application/json
```

## Request Body

All fields below are required.

| Field | Type | Required | Validation |
| --- | --- | --- | --- |
| `fullName.firstName` | string | Yes | Minimum 3 characters |
| `fullName.lastName` | string | Yes | Minimum 2 characters |
| `email` | string | Yes | Must be a valid email address |
| `password` | string | Yes | Minimum 6 characters |

Example:

```json
{
  "fullName": {
    "firstName": "John",
    "lastName": "Doe"
  },
  "email": "john.doe@example.com",
  "password": "secure123"
}
```

## Success Response

**Status code:** `201 Created`

```json
{
  "token": "<jwt-token>",
  "user": {
    "_id": "<mongodb-user-id>",
    "fullName": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "email": "john.doe@example.com",
    "socketId": null
  }
}
```

The password is not returned in the success response.

## Error Responses

| Status code | Meaning |
| --- | --- |
| `400 Bad Request` | The request body is missing required fields or fails validation, such as an invalid email, a short first name, or a password shorter than 6 characters |
| `500 Internal Server Error` | The user could not be created because of a server or database error |

Example validation error response:

```json
{
  "errors": [
    {
      "msg": "Invalid Email",
      "param": "email",
      "location": "body"
    }
  ]
}
```

# POST /api/users/login

## Description

Authenticates an existing user with an email and password. On success, the
endpoint returns a JWT authentication token and the authenticated user's
details.

## Endpoint

```text
POST /api/users/login
```

## Content Type

```text
Content-Type: application/json
```

## Request Body

All fields below are required.

| Field | Type | Required | Validation |
| --- | --- | --- | --- |
| `email` | string | Yes | Must be a valid email address |
| `password` | string | Yes | Must be at least 6 characters |

Example:

```json
{
  "email": "john.doe@example.com",
  "password": "secure123"
}
```

## Success Response

**Status code:** `200 OK`

```json
{
  "message": "Login successful",
  "token": "<jwt-token>",
  "user": {
    "_id": "<mongodb-user-id>",
    "fullName": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "email": "john.doe@example.com"
  }
}
```

The password is not returned in the success response.

## Error Responses

| Status code | Meaning |
| --- | --- |
| `400 Bad Request` | The request body is missing required fields or fails validation |
| `401 Unauthorized` | The email or password is incorrect |
| `500 Internal Server Error` | Login could not be completed because of a server or database error |

Example invalid credentials response:

```json
{
  "message": "invalid email or password"
}
```

# GET /api/users/userProfile

## Description

Returns the profile of the currently authenticated user. The request must
include a valid JWT token, either in the `Authorization` header or in the
`token` cookie.

## Endpoint

```text
GET /api/users/userProfile
```

## Authentication

The JWT can be sent using one of the following methods:

```text
Authorization: Bearer <jwt-token>
```

or:

```text
Cookie: token=<jwt-token>
```

## Success Response

**Status code:** `200 OK`

```json
{
  "user": {
    "_id": "<mongodb-user-id>",
    "fullName": {
      "firstName": "John",
      "lastName": "Doe"
    },
    "email": "john.doe@example.com",
    "socketId": null
  }
}
```

## Error Responses

| Status code | Meaning |
| --- | --- |
| `401 Unauthorized` | No token was provided, the token is invalid or expired, or the associated user does not exist |
| `500 Internal Server Error` | The profile could not be retrieved because of a server or database error |

Example unauthorized response:

```json
{
  "message": "invaid token"
}
```

# POST /api/users/logout

## Description

Logs out the currently authenticated user. The server clears the `token`
cookie and adds the supplied JWT to the blacklist collection.

Blacklisted tokens are stored with a 24-hour TTL. MongoDB automatically
removes an expired blacklist entry after 24 hours.

## Endpoint

```text
POST /api/users/logout
```

## Authentication

The JWT can be sent using one of the following methods:

```text
Authorization: Bearer <jwt-token>
```

or:

```text
Cookie: token=<jwt-token>
```

## Request Example

Using an authorization header:

```http
POST /api/users/logout HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example
Cookie: token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.example
```

No JSON request body is required.

## Success Response

**Status code:** `200 OK`

```json
{
  "message": "logout successful"
}
```

## Blacklisting Example

During logout, the controller creates a document in the blacklist
collection:

```json
{
  "token": "<jwt-token>",
  "createdAt": "<logout-date>"
}
```

The document has a TTL of 86,400 seconds (24 hours). Subsequent requests
using the same token can be rejected by checking for a matching blacklist
document before authenticating the user.

Example middleware blacklist check:

```javascript
const blacklistTokenModel = require("../models/blacklistToken.models");

const isBlacklisted = await blacklistTokenModel.findOne({ token });

if (isBlacklisted) {
  return res.status(401).json({ message: "Token is blacklisted" });
}
```

## Error Responses

| Status code | Meaning |
| --- | --- |
| `401 Unauthorized` | No token was provided or the token is invalid or expired |
| `500 Internal Server Error` | The token could not be added to the blacklist or logout could not be completed |

Example missing token response:

```json
{
  "message": "No token provided"
}
```

# POST /api/captains/register

## Description

Registers a new captain account. The API validates the nested `fullName` and
`vehicale` fields, hashes the password before saving, creates the captain in
MongoDB, and returns a JWT token. The password is not included in the response.

## Endpoint

```text
POST /api/captains/register
```

**Base URL:**

```text
http://localhost:3000
```

## Headers

```text
Content-Type: application/json
Accept: application/json
```

## Request Body

All fields below are required.

| Field | Type | Required | Validation |
| --- | --- | --- | --- |
| `fullName.firstName` | string | Yes | Minimum 3 characters |
| `fullName.lastName` | string | Yes | Minimum 2 characters |
| `email` | string | Yes | Must be a valid email address |
| `password` | string | Yes | Minimum 6 characters |
| `vehicale.color` | string | Yes | Must not be empty |
| `vehicale.plateNumber` | string | Yes | Must not be empty |
| `vehicale.seats` | number | Yes | Must be an integer of at least 1 |

## Example Request

```json
{
  "fullName": {
    "firstName": "Rahul",
    "lastName": "Sharma"
  },
  "email": "captain@gmail.com",
  "password": "123456",
  "vehicale": {
    "color": "Black",
    "plateNumber": "UP14AB1234",
    "seats": 4
  }
}
```

## Success Response

**Status code:** `201 Created`

```json
{
  "newCaptain": {
    "_id": "<mongodb-captain-id>",
    "fullName": {
      "firstName": "Rahul",
      "lastName": "Sharma"
    },
    "email": "captain@gmail.com",
    "status": "inactive",
    "vehicale": {
      "color": "Black",
      "plateNumber": "UP14AB1234",
      "seats": 4
    },
    "__v": 0
  },
  "token": "<jwt-token>"
}
```

The hashed password is not exposed in this response.

## Error Responses

| Status code | Meaning |
| --- | --- |
| `400 Bad Request` | One or more required fields are missing or fail validation |
| `409 Conflict` | A captain with the submitted email already exists |
| `500 Internal Server Error` | Captain creation or database processing failed |

### Example Validation Error

**Status code:** `400 Bad Request`

```json
{
  "errors": [
    {
      "type": "field",
      "value": "Rah",
      "msg": "First name must be at least 3 characters long",
      "path": "fullName.firstName",
      "location": "body"
    }
  ]
}
```

### Example Duplicate Email Error

**Status code:** `409 Conflict`

```json
{
  "message": "Captain with this email already exists"
}
```

# POST /api/captains/login

## Description

Authenticates an existing captain using email and password. On success, the
server sets a `token` cookie and returns the JWT in the JSON response.

## Endpoint

```text
POST /api/captains/login
```

**Base URL:**

```text
http://localhost:3000
```

## Headers

```text
Content-Type: application/json
Accept: application/json
```

## Request Body

| Field | Type | Required | Validation |
| --- | --- | --- | --- |
| `email` | string | Yes | Must be a valid email address |
| `password` | string | Yes | Minimum 6 characters |

## Example Request

```json
{
  "email": "captain@gmail.com",
  "password": "123456"
}
```

## Success Response

**Status code:** `200 OK`

The response also sets:

```text
Set-Cookie: token=<jwt-token>
```

```json
{
  "message": "Login successful",
  "token": "<jwt-token>",
  "captain": {
    "_id": "<mongodb-captain-id>",
    "fullName": {
      "firstName": "Rahul",
      "lastName": "Sharma"
    },
    "email": "captain@gmail.com",
    "vehicale": {
      "color": "Black",
      "plateNumber": "UP14AB1234",
      "seats": 4
    },
    "status": "inactive"
  }
}
```

The response never includes the captain password.

## Error Responses

| Status code | Meaning |
| --- | --- |
| `400 Bad Request` | The email or password fails validation |
| `401 Unauthorized` | The email or password is incorrect |

### Example Invalid Credentials

**Status code:** `401 Unauthorized`

```json
{
  "message": "Invalid email or password"
}
```

# GET /api/captains/captainProfile

## Description

Returns the currently authenticated captain profile.

## Endpoint

```text
GET /api/captains/captainProfile
```

**Base URL:**

```text
http://localhost:3000
```

## Authentication

Send the JWT as a Bearer token:

```text
Authorization: Bearer <jwt-token>
```

The middleware also accepts the `token` cookie set during login.

## Example Request

```text
GET /api/captains/captainProfile
Authorization: Bearer <jwt-token>
Accept: application/json
```

## Success Response

**Status code:** `200 OK`

```json
{
  "captain": {
    "_id": "<mongodb-captain-id>",
    "fullName": {
      "firstName": "Rahul",
      "lastName": "Sharma"
    },
    "email": "captain@gmail.com",
    "status": "inactive",
    "vehicale": {
      "color": "Black",
      "plateNumber": "UP14AB1234",
      "seats": 4
    },
    "__v": 0
  }
}
```

The password is omitted because it is a hidden Mongoose field.

## Error Responses

| Status code | Meaning |
| --- | --- |
| `401 Unauthorized` | No token was provided, the token is invalid or expired, or the token was blacklisted |
| `404 Not Found` | The authenticated captain no longer exists |

### Example Missing Token

**Status code:** `401 Unauthorized`

```json
{
  "message": "no token provided"
}
```

### Example Blacklisted Token

**Status code:** `401 Unauthorized`

```json
{
  "message": "token is blacklisted"
}
```

# POST /api/captains/logout

## Description

Logs out the currently authenticated captain. The server clears the `token`
cookie and adds the supplied JWT to the blacklist collection.

## Endpoint

```text
POST /api/captains/logout
```

**Base URL:**

```text
http://localhost:3000
```

## Authentication

Send the JWT as a Bearer token:

```text
Authorization: Bearer <jwt-token>
```

The middleware also accepts the `token` cookie set during login.

## Example Request

```text
POST /api/captains/logout
Authorization: Bearer <jwt-token>
Accept: application/json
```

No JSON request body is required.

## Success Response

**Status code:** `200 OK`

```json
{
  "message": "Logout successful"
}
```

The server also expires the outgoing `token` cookie.

## Error Responses

| Status code | Meaning |
| --- | --- |
| `401 Unauthorized` | No token was provided, the token is invalid or expired, or the token was blacklisted |
| `500 Internal Server Error` | The token could not be added to the blacklist |
