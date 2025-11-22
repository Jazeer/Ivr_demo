Perfect — here is a **clean, simple, short, professional README.md** (Option A), exactly suitable for your GitHub repo.

You can copy–paste this directly into your `README.md` file.

---

# ✅ **Minimal, Clean README.md (Option A)**

````markdown
# InspireWorks IVR Demo (Plivo + Node.js)

This is a simple 2-level IVR demo built using **Node.js**, **Express**, and the **Plivo Voice API**.  
It demonstrates basic IVR capabilities including DTMF input, branching logic, and call forwarding.

---

## 🚀 Features

### **Level 1 — Language Selection**
- Press **1** → English  
- Press **2** → Spanish  

### **Level 2 — English**
- Press **1** → Play an audio file  
- Press **2** → Connect to a live associate  

### **Level 2 — Spanish**
- Press **1** → Play an audio file  
- Press **2** → Connect to a live associate  

---

## 📦 Installation

Clone the repository:

```bash
git clone https://github.com/Jazeer/Ivr_demo.git
cd Ivr_demo
````

Install dependencies:

```bash
npm install
```

---

## ⚙️ Environment Setup

Create a `.env` file (based on `.env.example`):

```
PLIVO_AUTH_ID=your_auth_id
PLIVO_AUTH_TOKEN=your_auth_token
PLIVO_FROM_NUMBER=your_plivo_number
ASSOCIATE_NUMBER=your_associate_number
BASE_URL=https://your-ngrok-url
```

---

## ▶️ Running the Server

Start the Node server:

```bash
node server.js
```

Expose your server publicly using ngrok:

```bash
ngrok http 3000
```

Update your Plivo **Answer URL**:

```
https://<your-ngrok-url>/ivr/entry
```

---

## 📞 Optional: Trigger Outbound Call

```bash
POST /trigger-outbound
{
  "to": "<destination-number>"
}
```

---