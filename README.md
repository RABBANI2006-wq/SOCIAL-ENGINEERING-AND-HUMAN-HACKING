# 🛡️ Social Engineering & Human Hacking – Detection and Awareness System

\<p align="center">
&#x20; \<strong>Identify Social Engineering Threats. Improve Security Awareness. Protect People.\</strong>
\</p>

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" />
&#x20; \<img src="[https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Express.js-4-000000?style=for-the-badge&logo=express&logoColor=white](https://img.shields.io/badge/Express.js-4-000000?style=for-the-badge\&logo=express\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)" />
&#x20; \<img src="[https://img.shields.io/badge/Socket.IO-Realtime-010101?style=for-the-badge&logo=socketdotio&logoColor=white](https://img.shields.io/badge/Socket.IO-Realtime-010101?style=for-the-badge\&logo=socketdotio\&logoColor=white)" />
\</p>

## 📌 Introduction

Social Engineering and Human Hacking are techniques in which attackers manipulate people into revealing confidential information, sharing passwords, clicking malicious links, or performing unauthorized actions. These attacks exploit human trust, emotions, urgency, and lack of security awareness.

This project, **Social Engineering & Human Hacking – Detection and Awareness System**, is a web-based security application developed using the MERN stack. It helps users identify suspicious messages, understand common social engineering techniques, and improve their ability to respond to potential cyber threats.

The application combines a rule-based message analyzer, interactive attack simulations, awareness quizzes, incident reporting, IoT sensor monitoring, and real-time security alerts in a centralized dashboard.

## 🔍 Research Gap

Traditional cybersecurity solutions often focus on technical protection, such as firewalls and antivirus software, while human behavior remains an important security risk.

Users may still fall victim to phishing emails, fraudulent phone calls, fake payment requests, malicious links, and other manipulation techniques. Security awareness training is also often separated from threat monitoring and incident reporting.

This project addresses these limitations by bringing message analysis, practical attack simulations, awareness training, incident reporting, and real-time alerts together in one platform.

## 🎯 Problem Statement

To develop an integrated social engineering detection and awareness system that identifies suspicious communication patterns, demonstrates common human manipulation techniques, educates users about cybersecurity threats, and provides real-time alerts and incident reporting to improve human-centered security awareness.

## 🎯 Project Objectives

- Identify suspicious messages and potential phishing attempts.
- Detect common social engineering indicators.
- Educate users about phishing, vishing, smishing, pretexting, and baiting.
- Provide interactive security awareness simulations.
- Monitor sensor readings and generate warnings.
- Display real-time security alerts and dashboard statistics.
- Allow users to report suspicious incidents.
- Evaluate cybersecurity awareness through quizzes.

## ✨ Key Features

| Feature                  | Description                                                                     |
| ------------------------ | ------------------------------------------------------------------------------- |
| 📊 Security Dashboard    | Displays threat statistics, alerts, and activity charts.                        |
| 🔍 Message Analyzer      | Analyzes pasted messages using rule-based detection.                            |
| 🚨 Threat Scoring        | Assigns a risk score and identifies suspicious indicators.                      |
| 🎭 Attack Simulation     | Demonstrates fake IT calls, fraudulent CEO requests, and USB baiting scenarios. |
| 🌐 IoT Sensor Monitoring | Displays temperature and vibration readings with warnings.                      |
| ⚡ Real-Time Alerts       | Updates security notifications through Socket.IO.                               |
| 🧠 Awareness Quiz        | Tests users' knowledge of cybersecurity practices.                              |
| 📝 Incident Reporting    | Allows users to submit and review suspicious activity reports.                  |
| 📈 Threat Analytics      | Visualizes security activity through interactive charts.                        |

## 🏗️ Implementation Steps

### 1. Requirement Analysis

Studied common social engineering attacks and identified the need for a platform that combines threat detection, user awareness, and incident reporting.

### 2. Frontend Development

Developed the user interface using React.js, including the dashboard, analyzer, simulation, IoT sensors, quiz, and reports sections.

### 3. Backend Development

Created REST APIs using Node.js and Express.js to handle message analysis, security statistics, incident reports, and sensor information.

### 4. Social Engineering Detection

Implemented a rule-based detection engine that checks messages for urgency, suspicious links, credential requests, financial demands, impersonation, and other warning signs.

### 5. Threat Scoring and Classification

Developed a scoring mechanism that assigns risk levels based on the suspicious indicators found in the submitted message.

### 6. Attack Simulation

Created interactive scenarios that demonstrate social engineering techniques and teach users how to respond safely.

### 7. IoT Sensor Integration

Implemented sensor monitoring endpoints that accept temperature and vibration readings from devices such as ESP32, Arduino, or Raspberry Pi. Simulated readings are used when external hardware is not connected.

### 8. Real-Time Communication

Integrated Socket.IO to broadcast alerts, dashboard updates, and sensor information without requiring manual page refreshes.

### 9. Database Integration

Integrated MongoDB with Mongoose to store security alerts and submitted incident reports. In-memory storage is available when MongoDB is not reachable.

### 10. Testing and Evaluation

Tested the message analyzer, reporting functionality, awareness quiz, real-time notifications, and sensor monitoring features.

## 💡 What We Have Built

We have developed a full-stack Social Engineering and Human Hacking Detection and Awareness System that helps users recognize and understand cybersecurity threats. The application analyzes suspicious messages, identifies potential social engineering indicators, and assigns a risk score based on predefined detection rules.

We have also built interactive attack simulations to demonstrate real-world manipulation scenarios, an awareness quiz to evaluate users' knowledge, and an incident reporting system to record suspicious activities. The dashboard provides real-time alerts and security statistics, while the IoT monitoring module displays sensor readings and generates warnings when abnormal values are detected.

## 🔄 Application Workflow

1. User interacts with the security dashboard.
2. Suspicious messages are submitted to the analyzer.
3. The backend evaluates the message using detection rules.
4. A threat score and suspicious indicators are generated.
5. Security alerts are displayed when the risk score meets the configured threshold.
6. Users practice identifying attacks through simulations and quizzes.
7. Suspicious incidents can be submitted through the reporting section.
8. Sensor readings are monitored and abnormal values generate warnings.
9. Dashboard information and alerts are updated in real time.

## 🛠️ Technology Stack

| Technology | Purpose                                            |
| ---------- | -------------------------------------------------- |
| React.js   | Builds the interactive user interface.             |
| Node.js    | Handles backend application execution.             |
| Express.js | Develops REST APIs and server routes.              |
| MongoDB    | Stores alerts and incident reports.                |
| Mongoose   | Manages MongoDB data models.                       |
| Socket.IO  | Enables real-time communication and notifications. |
| Recharts   | Displays threat activity and sensor charts.        |
| JavaScript | Implements frontend and backend functionality.     |
| HTML5      | Structures the application interface.              |
| CSS3       | Provides responsive styling and visual effects.    |
| Vite       | Runs the frontend development environment.         |

## 📂 Project Structure

```text
se-mern/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── pages.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── detector.js
│   ├── store.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── package.json
└── README.md
```

## ⚙️ Getting Started

Follow these steps to download, configure, and run the project locally.

### 📋 What You Need

- Node.js 18 or later.
- npm package manager.
- MongoDB (optional; in-memory storage is supported).
- Visual Studio Code or another code editor.
- Git.
- A modern web browser.
- ESP32, Arduino, or Raspberry Pi (optional, for external sensor data).

### 💻 Installation and Setup

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Navigate to the project folder**

```bash
cd se-mern
```

**Step 3: Install all dependencies**

```bash
npm run install-all
```

**Step 4: Configure environment variables**

Copy the example environment file:

```bash
cp server/.env.example server/.env
```

The default configuration is:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/social_engineering
```

MongoDB is optional. If it is unavailable, the application automatically uses in-memory storage.

**Step 5: Start the frontend and backend**

```bash
npm run dev
```

**Step 6: Open the application**

Visit:

```text
http://localhost:5173
```

The backend API runs at:

```text
http://localhost:5000
```

## 🔌 API Endpoints

| Method | Endpoint       | Purpose                               |
| ------ | -------------- | ------------------------------------- |
| GET    | `/api/stats`   | Retrieves dashboard statistics.       |
| GET    | `/api/alerts`  | Retrieves security alerts.            |
| GET    | `/api/reports` | Retrieves submitted incident reports. |
| GET    | `/api/sensor`  | Retrieves current sensor readings.    |
| POST   | `/api/analyze` | Analyzes a submitted message.         |
| POST   | `/api/reports` | Submits an incident report.           |
| POST   | `/api/quiz`    | Updates awareness quiz statistics.    |
| POST   | `/api/sensor`  | Receives external sensor readings.    |

## 🧪 Testing and Demonstration

The application can be tested using the following scenarios:

- Submit a suspicious email containing an urgent request.
- Test messages that request passwords, OTPs, or financial information.
- Examine shortened or suspicious links.
- Complete the fake IT call and CEO gift-card simulations.
- Test the awareness quiz.
- Submit a suspicious activity report.
- Monitor simulated temperature and vibration readings.
- Send external sensor readings through the sensor API.

**Note:** Security alerts and sensor readings are simulated for demonstration unless real devices provide data. Dashboard figures are sample data and should not be interpreted as official cybersecurity statistics.

## 📚 Each Learning Module Includes

- Understanding social engineering and human hacking.
- Identifying phishing, vishing, and smishing attacks.
- Recognizing pretexting, baiting, and tailgating.
- Understanding suspicious links and credential theft.
- Learning safe communication and verification practices.
- Exploring rule-based threat detection.
- Understanding real-time security monitoring.
- Practicing incident reporting and awareness assessment.

## 🎓 Lessons and Other Courses

This project provides practical exposure to cybersecurity awareness, social engineering detection, full-stack web development, REST API development, database integration, real-time communication, and IoT-based monitoring.

Users can further explore cybersecurity fundamentals, ethical hacking, network security, secure application development, and incident response to strengthen their knowledge.

## 🤝 Want to Help?

Contributions and suggestions are welcome. You can help improve this project by enhancing detection rules, adding new attack scenarios, improving the user interface, expanding awareness quizzes, and supporting additional IoT devices.

## 🧑‍💻 Contributing

1. Fork the repository.
2. Create a new branch for your feature.
3. Make your changes.
4. Test the updated functionality.
5. Commit your changes with a meaningful message.
6. Push your branch to GitHub.
7. Submit a pull request.

## ™️ Trademarks

All product names, logos, and trademarks mentioned in this repository belong to their respective owners. Their use is for identification and educational purposes only.

## 🆘 Getting Help

If you encounter any issues while installing, configuring, or running the application, open an issue in the GitHub repository.

When reporting an issue, include:

- A clear description of the problem.
- Steps to reproduce the issue.
- Relevant error messages.
- Screenshots, if helpful.

Do not include real passwords, OTPs, confidential business information, or other sensitive data in submitted examples.

## 🔐 Ethical Use Disclaimer

This project is developed for educational, cybersecurity awareness, and defensive security purposes. It is intended to help users recognize social engineering techniques and improve their ability to respond to suspicious activities. Do not use the project to deceive, impersonate, manipulate, or access other people's accounts or information without authorization.

---

\<p align="center">   \<strong>⭐ If you find this project useful, consider giving the repository a star!\</strong> \</p>

\<p align="center">   Built with ❤️ using the MERN Stack and Socket.IO. \</p>
