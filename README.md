# InspireWorks IVR Demo (Plivo + Node.js)

This project is a simple 2-level IVR system built using **Node.js**, **Express**, and **Plivo Voice API**.  
It demonstrates:

- Outbound call triggering  
- Multi-level IVR menu  
- DTMF input handling using `<GetInput>`  
- Branching logic (Language → Action)  
- Playing an audio file  
- Forwarding calls to a live associate  
- Using Ngrok as public Answer URL  

---

## 🚀 Features

### **Level 1 — Language Selection**
- Press **1** → English  
- Press **2** → Spanish  

### **Level 2 (English)**
- Press **1** → Play an audio file  
- Press **2** → Connect to associate  

### **Level 2 (Spanish)**
- Press **1** → Play an audio file  
- Press **2** → Connect to associate  

---

## 📦 Installation

Clone the repo:

```bash
git clone https://github.com/Jazeer/Ivr_demo.git
cd Ivr_demo
