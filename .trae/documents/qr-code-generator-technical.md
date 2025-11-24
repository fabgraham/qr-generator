## 1. Architecture Design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[QR Server API]
    
    subgraph "Frontend Layer"
        B
    end
    
    subgraph "External Services"
        C
    end
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Backend: None (client-side only application)
- External API: QR Server API for QR code generation

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page with QR code generator interface |

## 4. API Definitions

### 4.1 QR Code Generation API
```
GET https://api.qrserver.com/v1/create-qr-code/
```

Request Parameters:
| Param Name | Param Type | isRequired | Description |
|------------|-------------|-------------|-------------|
| data | string | true | The data to encode in the QR code |
| size | string | false | Dimensions in pixels (e.g., "200x200") |
| format | string | false | Output format (png, svg, eps) |

Example Usage:
```
https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://example.com
```

## 5. Component Architecture

```mermaid
graph TD
    A[App] --> B[Header]
    A --> C[TabNavigation]
    A --> D[InputSection]
    A --> E[QRDisplay]
    A --> F[ActionButtons]
    
    D --> G[URLInput]
    D --> H[TextInput]
    D --> I[ContactInput]
    
    E --> J[QRCodeImage]
    E --> K[DataPreview]
```

## 6. Data Models

### 6.1 Contact Form Data Structure
```typescript
interface ContactData {
  name: string;
  phone: string;
  email: string;
  organization: string;
  website: string;
}
```

### 6.2 QR Code Generation State
```typescript
interface QRState {
  inputType: 'url' | 'text' | 'contact';
  data: string;
  isGenerating: boolean;
  error: string | null;
}
```

## 7. Key Implementation Details

### 7.1 vCard Format Generation
The application generates proper vCard 3.0 format for contact information:
```
BEGIN:VCARD
VERSION:3.0
FN:Full Name
ORG:Organization
TEL:Phone Number
EMAIL:Email Address
URL:Website
END:VCARD
```

### 7.2 URL Handling
URLs are passed directly to the QR code without additional formatting to ensure they trigger the browser when scanned, rather than initiating a search query.

### 7.3 Image Download
QR codes are downloaded as PNG files using the HTML5 Canvas API and the download attribute on anchor elements.

### 7.4 Responsive Design
CSS Grid and Flexbox are used for layout with mobile-first breakpoints at 640px, 768px, and 1024px for optimal display across devices.