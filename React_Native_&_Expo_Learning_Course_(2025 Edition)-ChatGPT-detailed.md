# React Native & Expo Full Course (2025 Edition)

This course takes you from **zero to full mobile app deployment** in 6 weeks using **React Native** and **Expo**. It includes in-depth theory, hands-on examples, projects, quizzes, and a final deployment guide.

---

## 🗓️ **WEEK 1: Getting Started with React Native & Expo**

### 🎯 Objectives

* Understand what React Native & Expo are.
* Install and configure development tools.
* Build and run your first React Native app.
* Understand Expo project structure.

### 📘 Lessons Breakdown

#### **Lesson 1: What is React Native?**

React Native enables you to build cross-platform mobile apps using **JavaScript and React**.

**Example:**

```jsx
import React from 'react';
import { View, Text } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Hello React Native 👋</Text>
    </View>
  );
}
```

🧠 *React Native translates React components into real native components, not web views!*

---

#### **Lesson 2: Setting up Expo**

Expo simplifies React Native development — no need for Android Studio or Xcode initially.

**Setup:**

```bash
npm install -g expo-cli
expo init MyFirstApp
cd MyFirstApp
expo start
```

Scan the QR code with **Expo Go** to preview the app on your phone.

**File Overview:**

| File          | Description            |
| ------------- | ---------------------- |
| App.js        | App entry file         |
| package.json  | Dependencies & scripts |
| assets/       | Fonts, images, icons   |
| node_modules/ | Installed libraries    |

---

#### **Lesson 3: Styling in React Native**

React Native uses **JavaScript-based stylesheets** similar to CSS.

```jsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2'
  },
  text: {
    fontSize: 20,
    color: '#007aff'
  }
});
```

**Practice:**
Create a simple welcome screen showing your name and favorite color.

---

### 🧠 Assignment

Create a **Theme Toggle App** that switches between light and dark themes using `useState`.

✅ Outcome: Installed Expo, learned folder structure, and built your first working app.

---

## 🗓️ **WEEK 2: React Native Fundamentals**

### 🎯 Objectives

* Learn about Components, Props, and State.
* Handle user input and events.
* Create reusable components.

### 📘 Lessons Breakdown

#### **Lesson 1: Components and Props**

Components are building blocks of React Native.

```jsx
function Greeting({ name }) {
  return <Text>Hello, {name}!</Text>;
}
```

#### **Lesson 2: State and User Interaction**

```jsx
const [count, setCount] = useState(0);
<Button title="Add" onPress={() => setCount(count + 1)} />
<Text>{count}</Text>
```

#### **Lesson 3: Lists and Rendering**

```jsx
const data = ['Mango', 'Banana', 'Apple'];
<FlatList data={data} renderItem={({ item }) => <Text>{item}</Text>} />
```

#### **Lesson 4: Input Handling**

```jsx
<TextInput placeholder="Enter name" onChangeText={setName} />
<Text>Hello {name}</Text>
```

### 💻 Practice Project

Build a **To-Do List App** — add, display, and remove tasks.

---

## 🗓️ **WEEK 3: Styling & Layout**

### 🎯 Objectives

* Learn Flexbox and responsive design.
* Implement advanced styling using **NativeWind (Tailwind)**.

### 📘 Lessons Breakdown

#### **Lesson 1: Flexbox Mastery**

```jsx
<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
  <Text>Centered Content</Text>
</View>
```

#### **Lesson 2: NativeWind Setup**

```bash
npm install nativewind tailwindcss
```

```jsx
<View className="flex-1 bg-blue-500 justify-center items-center">
  <Text className="text-white text-lg">Hello Tailwind!</Text>
</View>
```

#### **Lesson 3: Adding Fonts & Images**

```jsx
import { Image } from 'react-native';
<Image source={require('./assets/profile.png')} style={{ width: 100, height: 100 }} />
```

### 💻 Project

Build a **Profile Page** with custom font, image, and social links.

---

## 🗓️ **WEEK 4: Navigation & API Integration**

### 🎯 Objectives

* Navigate between screens.
* Fetch and display data from APIs.

### 📘 Lessons Breakdown

#### **Lesson 1: React Navigation Setup**

```bash
npm install @react-navigation/native @react-navigation/stack
```

```jsx
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name="Home" component={HomeScreen} />
    <Stack.Screen name="Details" component={DetailsScreen} />
  </Stack.Navigator>
</NavigationContainer>
```

#### **Lesson 2: API Fetching**

```jsx
useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
    .then(setPosts);
}, []);
```

#### **Lesson 3: Lists & Details Navigation**

```jsx
<FlatList data={posts} renderItem={({ item }) => (
  <TouchableOpacity onPress={() => navigation.navigate('Details', { post: item })}>
    <Text>{item.title}</Text>
  </TouchableOpacity>
)} />
```

### 💻 Project

Build a **News App** fetching articles from an API and showing detailed screens.

---

## 🗓️ **WEEK 5: State Management & Authentication**

### 🎯 Objectives

* Manage global state with Redux Toolkit.
* Implement user authentication using Firebase.

### 📘 Lessons Breakdown

#### **Lesson 1: Redux Setup**

```bash
npm install @reduxjs/toolkit react-redux
```

Create a counter slice and connect it with the store.

#### **Lesson 2: Firebase Setup**

```bash
npm install firebase
```

Connect Firebase Authentication and create sign-up/sign-in screens.

### 💻 Project

Build an **Auth App** with Sign-Up, Login, and Logout using Firebase.

---

## 🗓️ **WEEK 6: Advanced Topics & App Deployment**

### 🎯 Objectives

* Optimize performance.
* Add animations and advanced features.
* Test and deploy your app.

### 📘 Lessons Breakdown

#### **Lesson 1: Performance Optimization**

Use `React.memo`, `useCallback`, and FlatList optimizations.

#### **Lesson 2: Animations**

Use **Reanimated** or **LayoutAnimation** for transitions.

#### **Lesson 3: Testing**

```bash
npm install --save-dev jest @testing-library/react-native
```

Write simple unit tests for components.

#### **Lesson 4: Deployment to Stores**

Build and publish your app:

```bash
expo build:android
expo build:ios
```

Upload to Play Store or App Store following Expo’s guide.

### 💻 Final Project

Build a **Mini E-Commerce App** with product listing, cart, and checkout. Deploy it publicly using Expo EAS.

✅ **Outcome:** You’ll master React Native, build production apps, and deploy them successfully.

---

---

## 🧩 WEEKLY QUIZZES & FINAL EXAM

### 🧠 Week 1 Quiz – Introduction & Setup

1. What is React Native primarily used for?
2. What is the main difference between React and React Native?
3. What command initializes a new Expo project?
4. Explain the role of `StyleSheet` in React Native.
5. **Challenge:** Modify an Expo app to show your name and favorite color.

### 🧠 Week 2 Quiz – Fundamentals

1. What are components in React Native?
2. How do you handle state updates in a functional component?
3. How can you pass data from parent to child components?
4. What does the `FlatList` component do?
5. **Challenge:** Build a counter app that increments and decrements a number.

### 🧠 Week 3 Quiz – Styling & Layout

1. What is Flexbox used for?
2. How do you center content both vertically and horizontally using Flexbox?
3. How do you add custom fonts in an Expo app?
4. What are NativeWind’s benefits over StyleSheet?
5. **Challenge:** Create a responsive profile layout with an avatar and description.

### 🧠 Week 4 Quiz – Navigation & APIs

1. What package is used for navigation in React Native?
2. How do you navigate to a different screen programmatically?
3. What hook is used for performing API requests?
4. How do you pass parameters between screens?
5. **Challenge:** Build a two-screen app that fetches and displays data from an API.

### 🧠 Week 5 Quiz – State Management & Authentication

1. What are the core concepts of Redux Toolkit?
2. How do you configure a Redux store in your app?
3. What Firebase service handles authentication?
4. What command installs Firebase in a React Native project?
5. **Challenge:** Implement a login screen that authenticates using Firebase.

### 🧠 Week 6 Quiz – Deployment & Advanced Concepts

1. What commands build an app for Android and iOS in Expo?
2. What is `useCallback` used for?
3. Name one library for animations in React Native.
4. How can you test components in React Native?
5. **Challenge:** Build and deploy a basic Expo app to your Expo account.

---

## 🎓 FINAL EXAM – Build a Complete App

### 🧱 Project Description

Build a **Task Manager App** that includes:

* User authentication with Firebase.
* CRUD operations using local state or Redux.
* Navigation (Home, Details, Profile).
* API integration to fetch motivational quotes.
* Persistent storage using AsyncStorage.
* Smooth animations and professional styling.
* Deployed version on **Expo EAS**.

### ✅ Evaluation Criteria

| Criteria                  | Weight |
| ------------------------- | ------ |
| Functionality             | 30%    |
| UI/UX Design              | 20%    |
| State Management          | 20%    |
| Performance Optimization  | 15%    |
| Deployment & Presentation | 15%    |

🎉 **Final Outcome:** You’ll have a production-ready mobile app deployed on Expo — an impressive portfolio project for your career as a React Native developer.
