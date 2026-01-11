# 📘 Contacts Backend – API Documentation

This document explains all available backend routes, their purpose,
successful responses, and error formats.  
It is intended for **frontend integration**.

---

## 🌍 Base URL

```
http://localhost:3000
```

---

## 🧪 Health Check

### GET `/`

**Description**  
Simple health check to confirm the backend is running.

**Response**

```json
Hello World!
```

---

## 👤 Contacts Routes

Base path:

```
/contacts
```

### GET `/contacts`

**Description**  
Returns all contacts with their **resolved relations** (after priority rules).

**Success Response (200)**

```json
[
  {
    "id": "uuid",
    "name": "alice",
    "email": "alice@example.com",
    "phone": "123456",
    "relations": [
      {
        "type": "BLOCKED",
        "contact": {
          "id": "uuid",
          "name": "mary",
          "email": "mary@example.com"
        }
      },
      {
        "type": "FRIEND_OF",
        "contact": {
          "id": "uuid",
          "name": "wiz",
          "email": "wiz@example.com"
        }
      }
    ]
  }
]
```

---

### POST `/contacts`

**Description**  
Creates a new contact.

**Request Body**

```json
{
  "name": "alice",
  "email": "alice@example.com",
  "phone": "123456"
}
```

**Success Response (201)**

```json
{
  "id": "uuid",
  "name": "alice",
  "email": "alice@example.com",
  "phone": "123456"
}
```

---

## 🔗 Relationships Routes

Base path:

```
/relationships
```

All relationship routes expect the same body structure:

```json
{
  "fromId": "contact-uuid",
  "toId": "contact-uuid"
}
```

---

### POST `/relationships/friend`

Creates a **FRIEND_OF** relation (bidirectional).

**Success Response (201)**

```json
{
  "message": "Friend relation created"
}
```

---

### POST `/relationships/work`

Creates a **WORKS_WITH** relation (bidirectional).

**Success Response (201)**

```json
{
  "message": "Work relation created"
}
```

---

### POST `/relationships/family`

Creates a **FAMILY_OF** relation (bidirectional).

**Success Response (201)**

```json
{
  "message": "Family relation created"
}
```

---

### POST `/relationships/block`

Creates a **BLOCKED** relation (one-directional).

**Important**

- Blocking does **not delete** other relations
- Priority resolution will hide weaker relations

**Success Response (201)**

```json
{
  "message": "Contact blocked"
}
```

---

## ❌ Error Handling

All errors follow the **same JSON format**.

### Business / Validation Error (400)

```json
{
  "status": "error",
  "statusCode": 400,
  "message": "You cannot create a relation with yourself",
  "path": "/relationships/friend",
  "timestamp": "2025-01-13T18:10:32.221Z"
}
```

### Not Found Error (404)

```json
{
  "status": "error",
  "statusCode": 404,
  "message": "Cannot find /unknown-route on this server!",
  "path": "/unknown-route",
  "timestamp": "2025-01-13T18:11:01.994Z"
}
```

### Internal Server Error (500)

```json
{
  "status": "error",
  "statusCode": 500,
  "message": "Internal Server Error",
  "path": "/contacts",
  "timestamp": "2025-01-13T18:11:45.113Z"
}
```

---

## 🧠 Notes for Frontend Developers

- Always rely on `statusCode`
- `relations` are already resolved by priority
- BLOCKED overrides all other relations
- Error format is stable and consistent

---

## ✅ Summary

✔ Clean REST API  
✔ Stable error contract  
✔ Graph-based relationship engine  
✔ Ready for frontend consumption
