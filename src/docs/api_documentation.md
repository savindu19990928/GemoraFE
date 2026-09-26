# Gemora Apparel API Documentation

Welcome to the Gemora Apparel API documentation for front-end clients. This API is designed for public visitors, allowing them to view our catalogue (categories, products) and stories, and to submit contact/quotation requests.

## Base URL
`https://admin.zevoracustom.lk/api/`

---

## Endpoints

### 1. Categories
**Endpoint:** `/api/categories/`
**Methods:** `GET`
**Description:** Retrieve a list of all product categories.

**Response Example:**
```json
[
  {
    "id": 1,
    "name": "T-Shirts",
    "description": "Premium cotton t-shirts."
  }
]
```

### 2. Products
**Endpoint:** `/api/products/`
**Methods:** `GET`
**Description:** Retrieve a list of all products. You can filter by category using the `category` query parameter.
**Query Parameters:**
- `category` (optional): ID of the category to filter products. Example: `/api/products/?category=1`

**Response Example:**
```json
[
  {
    "id": 1,
    "name": "Classic White Tee",
    "category": {
      "id": 1,
      "name": "T-Shirts",
      "description": "Premium cotton t-shirts."
    },
    "description": "A comfortable classic.",
    "price": "25.00",
    "image": "http://example.com/media/products/tee.jpg"
  }
]
```

### 3. Stories
**Endpoint:** `/api/stories/`
**Methods:** `GET`
**Description:** Retrieve a list of stories. Each story can contain up to 10 photos. Ordered by `story_order`.

**Response Example:**
```json
[
  {
    "id": 1,
    "title": "Summer Collection Launch",
    "story_order": 1,
    "description": "Behind the scenes of our summer shoot.",
    "photos": [
      {
        "id": 1,
        "photo": "http://example.com/media/stories/photo1.jpg",
        "description": "Sunny beach",
        "order_number": 1
      }
    ]
  }
]
```

### 4. Contact Us / Request Quotation
**Endpoint:** `/api/contact/`
**Methods:** `POST`
**Description:** Submit a contact form. This is used for requesting a quotation (promotional or wholesale) or for general inquiries.
**Headers:** `Content-Type: application/json`

**Request Body Parameters:**
- `customer_name` (string, required): Full name of the requester.
- `company_name` (string, optional): Name of the company.
- `reason` (string, required): Must be one of the following:
  - `promo`: Request quotation for promotional clothes
  - `wholesale`: Request quotation for wholesale
  - `other`: Other
- `email` (string, required): Valid email address.
- `mobile_number` (string, required): Contact number.

**Request Example:**
```json
{
  "customer_name": "Jane Doe",
  "company_name": "Tech Corp",
  "reason": "wholesale",
  "email": "jane.doe@example.com",
  "mobile_number": "94710000000"
}
```

**Response Example (201 Created):**
```json
{
  "id": 1,
  "customer_name": "Jane Doe",
  "company_name": "Tech Corp",
  "reason": "wholesale",
  "email": "jane.doe@example.com",
  "mobile_number": "94710000000",
  "created_at": "2026-08-09T10:00:00Z"
}
```

---
**Note on Security:**
- All endpoints are public and do not require authentication for reading (`GET`) or form submission (`POST`).
- Input is automatically sanitized on the backend.
