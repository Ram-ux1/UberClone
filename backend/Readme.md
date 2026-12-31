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
