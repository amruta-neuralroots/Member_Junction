# MemberJunction Local Installation Guide

## Prerequisites

| Requirement | Version | Notes |
|-------------|---------|-------|
| Node.js | v22+ (v24 recommended) | Download from https://nodejs.org |
| SQL Server | 2022+ | SQL Server Express (free) works |
| VS Code | Any recent | Download from https://code.visualstudio.com |
| SSMS | Any recent | SQL Server Management Studio |

---

## Step 1: Install SQL Server Express

1. Download SQL Server Express from:
   https://www.microsoft.com/en-us/sql-server/sql-server-downloads
2. Run the installer and choose **"Basic"** installation type
3. Also install **SSMS** (SQL Server Management Studio) from the same page

---

## Step 2: Configure SQL Server

### Enable TCP/IP on Port 1433
1. Open **SQL Server Configuration Manager**
2. Expand **"SQL Server Network Configuration"**
3. Click **"Protocols for SQLEXPRESS"**
4. Right-click **"TCP/IP"** → **"Enable"**
5. Double-click **"TCP/IP"** → go to **"IP Addresses"** tab
6. Scroll to **"IPAll"** → set **"TCP Port"** to `1433`, clear **"TCP Dynamic Ports"**
7. Click **OK**

### Enable Mixed Mode Authentication
1. Open SSMS and connect to `localhost\SQLEXPRESS` using Windows Authentication
2. Right-click **localhost\SQLEXPRESS** → **"Properties"**
3. Go to **"Security"**
4. Select **"SQL Server and Windows Authentication mode"**
5. Click **OK**

### Restart SQL Server
1. In SQL Server Configuration Manager → **"SQL Server Services"**
2. Right-click **"SQL Server (SQLEXPRESS)"** → **"Restart"**

### Add sqlcmd to System PATH
1. Press `Windows + S` → search **"Environment Variables"**
2. Click **"Edit the system environment variables"** → **"Environment Variables"**
3. Under **System variables**, find **"Path"** → click **"Edit"**
4. Click **"New"** and add:
   ```
   C:\Program Files\Microsoft SQL Server\Client SDK\ODBC\180\Tools\Binn
   ```
5. Click **OK** on all windows

---

## Step 3: Install MemberJunction CLI

Open a terminal in VS Code and run:

```
npm install --global @memberjunction/cli
```

---

## Step 4: Run the Installer

Navigate to your project directory and run:

```
mj install
```

Follow the prompts:
- **Version:** Select latest (e.g. v5.37.0)
- **Target directory not empty:** `y`
- **CodeGen database login:** Press Enter (default: `MJ_CodeGen`)
- **CodeGen database password:** Enter a secure password (e.g. `MJCodeGen@123`)
- **MJAPI database login:** Press Enter (default: `MJ_Connect`)
- **MJAPI database password:** Enter a secure password (e.g. `MJConnect@123`)
- **OpenAI API Key:** Press Enter to skip
- **Create a new user:** `y`

When prompted to run `mj-db-setup.sql`, **do not press Enter yet** — go to Step 5.

---

## Step 5: Run the Database Setup Script

1. Open **SSMS**
2. Connect to `localhost\SQLEXPRESS` using Windows Authentication
3. Go to **File → Open → File**
4. Open `mj-db-setup.sql` from your project directory
5. Press **F5** to execute
6. Wait for the success message:
   ```
   === MemberJunction database setup complete ===
   ```
7. Go back to the terminal and press **Y + Enter** to continue

---

## Step 6: Fix Configuration Files

### Fix `.env` (root)
Ensure the root `.env` file has these values (no single quotes around values):

```env
DB_HOST=localhost
DB_PORT=1433
CODEGEN_DB_USERNAME=MJ_CodeGen
CODEGEN_DB_PASSWORD=MJCodeGen@123
DB_USERNAME=MJ_Connect
DB_PASSWORD=MJConnect@123
DB_DATABASE=MemberJunction
DB_TRUST_SERVER_CERTIFICATE=true
```

### Fix `mj.config.cjs`
Add database connection overrides and fix `newUserSetup` to use PascalCase:

```javascript
// Add inside module.exports = { ... }

// Database Connection Overrides
dbHost: 'localhost',
dbPort: 1433,
dbDatabase: 'MemberJunction',
codeGenLogin: 'MJ_CodeGen',
codeGenPassword: 'MJCodeGen@123',
dbTrustServerCertificate: 'Y',

// New User Setup (must use PascalCase keys)
newUserSetup: {
  UserName: 'your-email@example.com',
  FirstName: 'FirstName',
  LastName: 'LastName',
  Email: 'your-email@example.com',
},
```

> **Important:** The `newUserSetup` keys must be PascalCase (`UserName`, `FirstName`, `LastName`, `Email`). Using camelCase will silently break CodeGen.

---

## Step 7: Complete the Installation

Resume the installer:

```
mj install
```

If CodeGen fails, run it separately first:

```
mj codegen
```

Then resume:

```
mj install
```

---

## Step 8: Set Up Authentication (Microsoft Entra / Azure AD)

MemberJunction requires OAuth authentication. Follow these steps to set up Microsoft Entra (free):

### Create a Microsoft Account
- Go to https://signup.live.com and create a free account
- Then sign in to https://portal.azure.com

### Register the App in Azure AD
1. In the Azure portal, search for **"Microsoft Entra ID"**
2. Click **"App registrations"** → **"+ New registration"**
3. Fill in:
   - **Name:** `MemberJunction`
   - **Supported account types:** Accounts in this organizational directory only
   - **Redirect URI:** Single-page application (SPA) → `http://localhost:4200`
4. Click **"Register"**
5. Copy the **Application (client) ID** and **Directory (tenant) ID**

### Update Configuration Files

**Root `.env`:**
```env
WEB_CLIENT_ID=<your-client-id>
TENANT_ID=<your-tenant-id>
```

**`apps/MJAPI/.env`:**
```env
WEB_CLIENT_ID=<your-client-id>
TENANT_ID=<your-tenant-id>
```

**`apps/MJExplorer/src/environments/environment.development.ts`:**
```typescript
"CLIENT_ID": "<your-client-id>",
"TENANT_ID": "<your-tenant-id>",
"CLIENT_AUTHORITY": "https://login.microsoftonline.com/<your-tenant-id>",
```

---

## Step 9: Start the Application

Open **two terminals** in VS Code:

**Terminal 1 — Start the API:**
```
npm run start:api
```

**Terminal 2 — Start the Explorer:**
```
npm run start:explorer
```

Once both are running, open **http://localhost:4200/** in your browser.

---

## Verification

| Service | URL | Expected |
|---------|-----|----------|
| API | http://localhost:4000/ | GraphQL server running |
| Explorer | http://localhost:4200/ | Login page visible |

Sign in with your Microsoft account to access MJExplorer.

---

## Common Issues

| Error | Cause | Fix |
|-------|-------|-----|
| `Connection refused at localhost:1433` | TCP/IP not enabled | Enable TCP/IP in SQL Server Configuration Manager |
| `Login failed for user 'MJ_CodeGen'` | Mixed mode auth not enabled | Enable SQL Server + Windows auth mode in SSMS |
| `config.server is required` | `newUserSetup` keys in camelCase | Change to PascalCase in `mj.config.cjs` |
| `Unsupported issuer` | Auth not configured in MJAPI `.env` | Add `WEB_CLIENT_ID` and `TENANT_ID` to `apps/MJAPI/.env` |
| `Missing TENANT_ID` | Auth not configured in Explorer | Update `environment.development.ts` |
