# React Native & Expo Learning Course (2025 Edition)

This course is designed to take you from a complete beginner to an advanced React Native & Expo developer through a structured, hands-on learning path.

---

## **Course Structure**

Duration: **6 Weeks (Flexible self-paced)**
Goal: **Build and deploy 3 mobile apps using Expo and React Native.**

---

## **WEEK 1: Getting Started with React Native & Expo**

### 🎯 Objectives:

* Understand what React Native and Expo are.
* Set up your local development environment correctly.
* Learn the structure of an Expo project.
* Create and run your first React Native app on your phone or emulator.

---

### 📘 Lesson 1: Introduction to React Native

**React Native** is a framework built by Facebook that lets you create mobile applications using JavaScript and React. It uses native components rather than web components, giving your app a native look and feel.

**Key Features:**

* One codebase for both Android and iOS.
* Uses native UI components for fast performance.
* Supported by a massive community and ecosystem.

#### Example:

```jsx
import React from 'react';
import { View, Text } from 'react-native';

const App = () => {
  return (
    <View>
      <Text>Hello, React Native!</Text>
    </View>
  );
};

export default App;
```

---

### 📘 Lesson 2: What is Expo?

Expo is a toolkit built around React Native to make development faster and easier. It handles a lot of native setup automatically so you can focus on building your app.

**Why Use Expo?**

* No need for Android Studio or Xcode initially.
* Easy to test your app with the **Expo Go** app.
* Comes with prebuilt APIs (Camera, Location, Notifications, etc.)

#### Commands:

```bash
npm install -g expo-cli
expo init HelloWorldApp
cd HelloWorldApp
expo start
```

Then, scan the QR code shown in the terminal using the Expo Go app on your mobile device.

---

### 📘 Lesson 3: Setting Up Your Environment

**Step 1:** Install [Node.js](https://nodejs.org/) (LTS version).
**Step 2:** Install Expo CLI globally:

```bash
npm install -g expo-cli
```

**Step 3:** Create your first project:

```bash
expo init HelloWorldApp
```

Choose the **blank (TypeScript or JavaScript)** template.

**Step 4:** Start the app:

```bash
cd HelloWorldApp
expo start
```

This command opens a browser window with the Expo developer tools. Scan the QR code using **Expo Go**.

---

### 📘 Lesson 4: Understanding Project Structure

When you open your Expo project, you’ll see these files:

* **App.js** – The main entry point of your app.
* **package.json** – Lists dependencies and scripts.
* **node_modules/** – Contains all installed packages.
* **assets/** – Stores images, fonts, and other media.

#### Example: Modifying `App.js`

```jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hello, Ibrahim! Welcome to React Native 🚀</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  text: {
    fontSize: 20,
    color: '#007AFF',
  },
});
```

---

### 💻 Practice Exercise:

1. Create a new Expo project.
2. Modify `App.js` to display your name and favorite color.
3. Change background color using inline or StyleSheet styling.

---

### 🧠 Assignment:

Build a **Theme Toggle App**:

* Add a button labeled **Toggle Theme**.
* When pressed, the app should switch between **light mode** and **dark mode**.

#### Hint:

Use `useState` to toggle background color:

```jsx
const [darkMode, setDarkMode] = useState(false);

<View style={{ backgroundColor: darkMode ? '#000' : '#fff', flex: 1 }}>
  <Button title="Toggle Theme" onPress={() => setDarkMode(!darkMode)} />
</View>
```

---

### 🧩 Challenge:

Add a TextInput where the user can enter their name, and display it dynamically below with a greeting.

---

### ✅ Outcome:

By the end of Week 1, you’ll have:

* Installed and configured Expo successfully.
* Understood how a React Native project is structured.
* Built your first simple React Native app and previewed it on a real device.

---

## **WEEK 2: React Native Fundamentals**

### 🎯 Objectives:

* Learn about Components, JSX, State, and Props.
* Handle user input and interaction.

### 🔹 Topics:

1. Functional Components & Hooks (`useState`, `useEffect`).
2. Passing data with Props.
3. Handling user input using `TextInput`.
4. Conditional rendering.

### 💻 Practice:

* Build a simple **To-Do App** with Add & Remove functionality.

### 🧠 Assignment:

* Add an input field and display the entered value in real-time.

---

## **WEEK 3: Styling & Layout**

### 🎯 Objectives:

* Learn Flexbox and responsive design in React Native.
* Use Tailwind (`nativewind`) for faster styling.

### 🔹 Topics:

1. Using `StyleSheet.create()`.
2. Flexbox: `justifyContent`, `alignItems`, `flexDirection`.
3. Tailwind setup in Expo.
4. Custom fonts and images.

### 💻 Practice:

* Build a **Profile Screen** with an avatar, name, and bio.

### 🧠 Assignment:

* Add a button to change the theme color dynamically.

---

## **WEEK 4: Navigation & API Integration**

### 🎯 Objectives:

* Navigate between screens.
* Fetch data from APIs and display lists.

### 🔹 Topics:

1. Installing and using React Navigation.
2. Stack and Tab navigation.
3. Fetching data using `fetch` and `axios`.
4. Displaying lists using `FlatList`.

### 💻 Practice:

* Build a **News App** that fetches and displays headlines.

### 🧠 Assignment:

* Add a Details screen showing full article info.

---

## **WEEK 5: State Management & Authentication**

### 🎯 Objectives:

* Manage complex state using Redux Toolkit.
* Implement login and signup with Firebase.

### 🔹 Topics:

1. Redux Toolkit setup.
2. Slices, Actions, and Store.
3. Firebase Authentication.
4. Token storage and secure login.

### 💻 Practice:

* Build an **Auth-based App** with Login/Signup pages.

### 🧠 Assignment:

* Add persistent login using Redux + AsyncStorage.

---

## **WEEK 6: Advanced Concepts & Deployment**

### 🎯 Objectives:

* Learn performance optimization, testing, and publishing.

### 🔹 Topics:

1. Optimizing FlatList and component performance.
2. Using Hermes engine.
3. Testing with Jest.
4. Building and deploying with Expo.

### 💻 Final Project:

* Build a **Mini E-Commerce App**:

  * Home screen (products list)
  * Product details
  * Shopping cart (Redux)
  * Checkout screen

### 🧠 Assignment:

* Deploy your app using `expo build:android` or `expo build:ios`.

---

## **After the Course:**

* Explore TypeScript in React Native.
* Learn animations with Reanimated 3.
* Contribute to open-source React Native projects.

---

✅ **Outcome:** By the end of this course, you’ll be able to confidently build, test, and deploy full-featured React Native apps using Expo.

---

## 📘 **React Native & Expo Study Plan Checklist**

### **📅 Weekly Progress Tracker**

| Week | Focus Area                               | Practice Completed | Assignment Done | Notes |
| ---- | ---------------------------------------- | ------------------ | --------------- | ----- |
| 1    | Getting Started with React Native & Expo | ☐                  | ☐               |       |
| 2    | React Native Fundamentals                | ☐                  | ☐               |       |
| 3    | Styling & Layout                         | ☐                  | ☐               |       |
| 4    | Navigation & API Integration             | ☐                  | ☐               |       |
| 5    | State Management & Authentication        | ☐                  | ☐               |       |
| 6    | Advanced Concepts & Deployment           | ☐                  | ☐               |       |

### **🧩 Project Checklist**

| Project | Description                           | Completed |
| ------- | ------------------------------------- | --------- |
| 1       | HelloWorld App (Intro Project)        | ☐         |
| 2       | To-Do App (React Native Fundamentals) | ☐         |
| 3       | Profile Screen (Styling & Layout)     | ☐         |
| 4       | News App (API Integration)            | ☐         |
| 5       | Auth-based App (Firebase + Redux)     | ☐         |
| 6       | Mini E-Commerce App (Final Project)   | ☐         |

### **🎯 Learning Goals Checklist**

* [ ] Master React Native fundamentals.
* [ ] Learn and apply Redux Toolkit for state management.
* [ ] Implement user authentication with Firebase.
* [ ] Use Expo APIs for native device features.
* [ ] Optimize app performance using Hermes.
* [ ] Test and deploy apps to the Play Store and App Store.

---

🗓 **Tip:** Check off each section as you complete it to track your progress and stay motivated!
