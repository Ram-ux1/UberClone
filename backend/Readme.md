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
