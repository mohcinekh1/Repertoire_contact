# Contacts Backend API - Advanced Features

## 🔍 Search & Filtering Features

### Search Contacts
**GET** `/search/search?query=john`
- Search contacts by name, email, or phone
- Minimum 2 characters, maximum 100 characters
- Returns up to 20 matching contacts

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "5551234567"
  }
]
```

### Get Mutual Friends
**GET** `/search/mutual-friends/:contactId1/:contactId2`
- Find contacts that are friends with both specified contacts
- Returns common friends list

**Response:**
```json
{
  "message": "Mutual friends retrieved successfully",
  "count": 3,
  "data": [
    {
      "id": "uuid",
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "phone": "5551111111"
    }
  ]
}
```

### Get Contacts by Degrees of Separation
**GET** `/search/:contactId/degrees?degrees=2`
- Find all contacts within N degrees of separation
- Degrees must be between 1 and 5
- Returns all connected contacts within the specified degree

**Response:**
```json
{
  "message": "Contacts within 2 degree(s) retrieved successfully",
  "count": 15,
  "data": [...]
}
```

---

## 👥 Contact Groups Features

### Create Contact Group
**POST** `/groups/`
- Create a new custom contact group
- Can include initial contacts

**Request Body:**
```json
{
  "name": "College Friends",
  "description": "Friends from university",
  "contactIds": ["uuid1", "uuid2"]
}
```

**Response:**
```json
{
  "message": "Contact group created successfully",
  "data": {
    "id": "group-uuid",
    "name": "College Friends",
    "description": "Friends from university",
    "type": "custom",
    "contactIds": ["uuid1", "uuid2"],
    "createdAt": "2026-01-01T00:00:00Z",
    "updatedAt": "2026-01-01T00:00:00Z"
  }
}
```

### Get All Groups
**GET** `/groups/`
- Retrieve all contact groups
- Includes member count and metadata

**Response:**
```json
{
  "message": "Contact groups retrieved successfully",
  "count": 3,
  "data": [...]
}
```

### Get Group by ID
**GET** `/groups/:groupId`
- Get detailed information about a specific group
- Includes all member contacts

### Update Group
**PUT** `/groups/:groupId`
- Update group name or description
- Does not modify member list

**Request Body:**
```json
{
  "name": "Updated Group Name",
  "description": "Updated description"
}
```

### Delete Group
**DELETE** `/groups/:groupId`
- Delete a contact group
- Does not delete the contacts, only the group

### Add Contact to Group
**POST** `/groups/:groupId/contacts/:contactId`
- Add a contact to an existing group
- Contact is added with no duplication

**Response:**
```json
{
  "message": "Contact added to group successfully"
}
```

### Remove Contact from Group
**DELETE** `/groups/:groupId/contacts/:contactId`
- Remove a contact from a group
- Contact remains in the system

**Response:**
```json
{
  "message": "Contact removed from group successfully"
}
```

### Get Groups for a Contact
**GET** `/groups/contact/:contactId`
- Retrieve all groups containing a specific contact
- Shows which groups a contact belongs to

**Response:**
```json
{
  "message": "Contact groups retrieved successfully",
  "count": 2,
  "data": [...]
}
```

---

## 📅 Relationship Features

### Relationship Timestamps
All relationships now include:
- `createdAt` - When the relationship was created
- `updatedAt` - When the relationship was last modified

### Relationship Metadata
Each relationship can include:
- `notes` - Freeform notes about the relationship
- `tags` - Array of tags (e.g., "college", "work", "childhood")
- `strength` - Relationship strength: `weak`, `moderate`, `strong`
- `howWeMetDescription` - How the contacts met
- `startDate` - When the relationship started
- `endDate` - When the relationship ended (for past relationships)

### Example Relationship Object
```json
{
  "fromId": "contact-uuid-1",
  "toId": "contact-uuid-2",
  "type": "FRIEND_OF",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2025-12-20T14:22:00Z",
  "notes": "Met in college, still in touch",
  "tags": ["college", "childhood-friend"],
  "strength": "strong",
  "howWeMetDescription": "Through a mutual friend at university",
  "startDate": "2014-09-01T00:00:00Z"
}
```

---

## 📊 Use Cases

### Example 1: Find Job Opportunities
```
1. Search for people with "tech" skills
2. Find mutual friends within 2 degrees
3. Check if any belong to "Companies" group
```

### Example 2: Organize Event
```
1. Create a group "Wedding Guests"
2. Search for contacts by location
3. Bulk add relevant contacts to group
```

### Example 3: Relationship Timeline
```
1. Get relationship history with specific contact
2. View timestamps and metadata
3. Track relationship evolution over time
```

### Example 4: Networking Analysis
```
1. Get contacts by degrees of separation (find connectors)
2. View mutual friends between potential partners
3. Identify key relationships for collaboration
```

---

## 🔑 Relationship Types

### Current Relationships
- `FRIEND_OF` - Bidirectional friendship
- `WORKS_WITH` - Bidirectional professional relationship
- `FAMILY_OF` - Bidirectional family member
- `BLOCKED` - Unidirectional blocking

### History Relationships
- `WAS_FRIEND_OF` - Past friendship
- `WAS_WORKS_WITH` - Past work relationship
- `WAS_BLOCKED` - Previously blocked contact

---

## 📈 Advanced Queries

### Get Strongest Network
```
GET /search/search?query=alice  // Find contact
GET /groups/contact/alice-id     // Get groups
GET /search/mutual-friends/alice-id/bob-id  // Find connections
```

### Analyze Network Growth
```
GET /contacts/:id/degrees?degrees=3
// Shows how network expands at each degree
```

### Group Collaboration View
```
GET /groups/
GET /groups/:groupId
// Understand team/group structure
```

---

## 🚀 Performance Tips

1. **Limit search queries** - Use specific terms for faster results
2. **Batch group operations** - Add multiple contacts in one request
3. **Cache degrees of separation** - Results can be expensive at degree 4+
4. **Use tags** - For quick filtering without expensive queries
5. **Organize with groups** - Better than relying on complex queries

---

## 🔒 Permissions (Future)

- Contacts: CRUD
- Groups: CRUD + membership management
- Search: Read-only
- Relationships: CRUD + metadata management

